import { Redis } from "@upstash/redis";
import { randomBytes } from "crypto";

const redis = Redis.fromEnv();

// Automatically expire inactive sessions and old QR tokens.
const SESSION_TTL_SECONDS = 3 * 60 * 60;
const TOKEN_TTL_SECONDS = 20;

export interface AttendanceSession {
  eventId: number;
  clubId: number;
  active: boolean;
  createdAt: number;
}

// Keep Redis keys unique to each event.
const sessionKey = (eventId: number) => `attendance:session:${eventId}`;

const tokenKey = (eventId: number) => `attendance:token:${eventId}`;

// Generate an unpredictable 256-bit QR token.
export function generateAttendanceToken(): string {
  return randomBytes(32).toString("hex");
}

// Create a session atomically to prevent duplicate active sessions.
export async function createAttendanceSession(
  eventId: number,
  clubId: number,
): Promise<string> {
  const session: AttendanceSession = {
    eventId,
    clubId,
    active: true,
    createdAt: Date.now(),
  };

  const token = generateAttendanceToken();

  const script = `
    if redis.call("EXISTS", KEYS[1]) == 1 then
      return 0
    end

    redis.call("SET", KEYS[1], ARGV[1], "EX", ARGV[3])
    redis.call("SET", KEYS[2], ARGV[2], "EX", ARGV[4])

    return 1
  `;

  const result = await redis.eval<unknown[], number>(
    script,
    [sessionKey(eventId), tokenKey(eventId)],
    [JSON.stringify(session), token, SESSION_TTL_SECONDS, TOKEN_TTL_SECONDS],
  );

  if (result !== 1) {
    throw new Error("An attendance session already exists.");
  }

  return token;
}

// Retrieve the active session belonging to an event.
export async function getAttendanceSession(
  eventId: number,
): Promise<AttendanceSession | null> {
  const data = await redis.get<AttendanceSession | string>(sessionKey(eventId));

  if (!data) return null;

  return typeof data === "string"
    ? (JSON.parse(data) as AttendanceSession)
    : data;
}

// Rotate the QR token after verifying session ownership.
// The previous token becomes invalid immediately.
export async function rotateAttendanceToken(
  eventId: number,
  clubId: number,
): Promise<string> {
  const token = generateAttendanceToken();

  const script = `
    local session = redis.call("GET", KEYS[1])

    if not session then
      return 0
    end

    local data = cjson.decode(session)

    if data.active ~= true or tonumber(data.clubId) ~= tonumber(ARGV[1]) then
      return 0
    end

    redis.call("SET", KEYS[2], ARGV[2], "EX", ARGV[3])

    return 1
  `;

  const result = await redis.eval<unknown[], number>(
    script,
    [sessionKey(eventId), tokenKey(eventId)],
    [clubId, token, TOKEN_TTL_SECONDS],
  );

  if (result !== 1) {
    throw new Error("Attendance session is not active or access is denied.");
  }

  return token;
}

// Validate the submitted token and active session in one Redis operation.
// This prevents token rotation from occurring between separate checks.
export async function validateAttendanceToken(
  eventId: number,
  submittedToken: string,
): Promise<boolean> {
  if (!/^[a-f0-9]{64}$/.test(submittedToken)) {
    return false;
  }

  const script = `
    local session = redis.call("GET", KEYS[1])
    local currentToken = redis.call("GET", KEYS[2])

    if not session or not currentToken then
      return 0
    end

    local data = cjson.decode(session)

    if data.active ~= true then
      return 0
    end

    if currentToken ~= ARGV[1] then
      return 0
    end

    return 1
  `;

  const result = await redis.eval<unknown[], number>(
    script,
    [sessionKey(eventId), tokenKey(eventId)],
    [submittedToken],
  );

  return result === 1;
}

// End the session and invalidate its current QR token.
// Only the club that owns the session can end it.
export async function endAttendanceSession(
  eventId: number,
  clubId: number,
): Promise<number> {
  const script = `
    local session = redis.call("GET", KEYS[1])

    if not session then
      return 0
    end

    local data = cjson.decode(session)

    if tonumber(data.clubId) ~= tonumber(ARGV[1]) then
      return 0
    end

    redis.call("DEL", KEYS[1], KEYS[2])

    return 1
  `;

  return redis.eval<unknown[], number>(
    script,
    [sessionKey(eventId), tokenKey(eventId)],
    [clubId],
  );
}
