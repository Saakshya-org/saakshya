import { NextResponse } from "next/server";
import { getUserFromToken } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { endAttendanceSession } from "@/lib/attendance-session";

export const runtime = "nodejs";

// Ensure requests originate from the same application.
function isSameOrigin(request: Request): boolean {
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
    // 1. Validate request origin.
    if (!isSameOrigin(request)) {
      return NextResponse.json(
        { error: "Invalid request origin." },
        { status: 403 },
      );
    }

    // 2. Authenticate the coordinator.
    const user = await getUserFromToken();

    if (!user || user.role !== "CLUB") {
      return NextResponse.json(
        { error: "Only club accounts can end attendance." },
        { status: 403 },
      );
    }

    // 3. Validate event ID.
    const body = await request.json().catch(() => null);
    const eventId = Number(body?.eventId);

    if (!Number.isSafeInteger(eventId) || eventId <= 0) {
      return NextResponse.json(
        { error: "A valid event ID is required." },
        { status: 400 },
      );
    }

    // 4. Verify that the event belongs to this club.
    const event = await prisma.event.findFirst({
      where: {
        id: eventId,
        clubId: user.id,
      },
      select: {
        id: true,
        title: true,
      },
    });

    if (!event) {
      return NextResponse.json(
        { error: "Event not found or access denied." },
        { status: 404 },
      );
    }

    // 5. Delete the Redis session and invalidate its QR token.
    const result = await endAttendanceSession(eventId, user.id);

    if (result === 0) {
      return NextResponse.json({
        success: true,
        message: "No active attendance session exists.",
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: "Attendance session ended successfully.",
        event: event.title,
      },
      {
        headers: {
          "Cache-Control": "no-store, private",
        },
      },
    );
  } catch (error) {
    console.error("End attendance error:", error);

    return NextResponse.json(
      { error: "Unable to end attendance session." },
      { status: 503 },
    );
  }
}
