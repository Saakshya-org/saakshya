import { NextResponse } from "next/server";
import { getUserFromToken } from "@/lib/auth";
import prisma from "@/lib/prisma";
import {
  createAttendanceSession,
  getAttendanceSession,
} from "@/lib/attendance-session";

export const runtime = "nodejs";

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");

  if (!origin || !host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    // 1. Protect against cross-origin requests.
    if (!isSameOrigin(request)) {
      return NextResponse.json(
        { error: "Invalid request origin." },
        { status: 403 },
      );
    }

    // 2. Authenticate the user.
    const user = await getUserFromToken();

    if (!user || user.role !== "CLUB") {
      return NextResponse.json(
        { error: "Only authenticated club accounts can start attendance." },
        { status: 403 },
      );
    }

    // 3. Validate request body.
    const body = await request.json().catch(() => null);
    const eventId = Number(body?.eventId);

    if (!Number.isSafeInteger(eventId) || eventId <= 0) {
      return NextResponse.json(
        { error: "A valid event ID is required." },
        { status: 400 },
      );
    }

    // 4. Verify event ownership on the server.
    const event = await prisma.event.findFirst({
      where: {
        id: eventId,
        clubId: user.id,
      },
      select: {
        id: true,
        title: true,
        date: true,
      },
    });

    if (!event) {
      return NextResponse.json(
        { error: "Event not found or you do not have permission." },
        { status: 404 },
      );
    }

    // 5. Enforce the event time window.
    const now = new Date();
    const eventStart = new Date(event.date);
    const eventEnd = new Date(eventStart.getTime() + 2 * 60 * 60 * 1000);

    if (now < eventStart || now > eventEnd) {
      return NextResponse.json(
        {
          error: "Attendance can only be started during the event time window.",
        },
        { status: 400 },
      );
    }

    // 6. Check whether a session is already active.
    const existingSession = await getAttendanceSession(eventId);

    if (existingSession?.active) {
      return NextResponse.json(
        {
          error: "Attendance has already been started for this event.",
        },
        { status: 409 },
      );
    }

    // 7. Create a secure server-side session.
    const token = await createAttendanceSession(eventId, user.id);

    // 8. Return only the information needed to display the QR.
    return NextResponse.json(
      {
        success: true,
        message: "Attendance started successfully.",
        event: {
          id: event.id,
          title: event.title,
        },
        token,
      },
      {
        status: 201,
        headers: {
          "Cache-Control": "no-store, private",
        },
      },
    );
  } catch (error) {
    console.error("Start attendance error:", error);

    return NextResponse.json(
      {
        error: "Unable to start attendance. Please try again.",
      },
      { status: 503 },
    );
  }
}
