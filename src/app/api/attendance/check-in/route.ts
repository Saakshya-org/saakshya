import { NextResponse } from "next/server";
import { getUserFromToken } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { validateAttendanceToken } from "@/lib/attendance-session";

export const runtime = "nodejs";

// Check that the request originated from the same application.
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
    // 1. Protect the endpoint against cross-origin requests.
    if (!isSameOrigin(request)) {
      return NextResponse.json(
        { error: "Invalid request origin." },
        { status: 403 },
      );
    }

    // 2. Authenticate the student using the existing HTTP-only JWT cookie.
    const user = await getUserFromToken();

    if (!user || user.role !== "STUDENT") {
      return NextResponse.json(
        { error: "Only authenticated students can mark attendance." },
        { status: 403 },
      );
    }

    if (!Number.isSafeInteger(user.id) || user.id <= 0) {
      return NextResponse.json(
        { error: "Invalid student account." },
        { status: 401 },
      );
    }

    // 3. Read and validate the QR information.
    const body = await request.json().catch(() => null);

    const eventId = Number(body?.eventId);
    const token = body?.token;

    if (
      !Number.isSafeInteger(eventId) ||
      eventId <= 0 ||
      typeof token !== "string" ||
      !/^[a-f0-9]{64}$/.test(token)
    ) {
      return NextResponse.json(
        { error: "Invalid QR information." },
        { status: 400 },
      );
    }

    // 4. Confirm that the event exists.
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      select: {
        id: true,
        title: true,
        date: true,
      },
    });

    if (!event) {
      return NextResponse.json({ error: "Event not found." }, { status: 404 });
    }

    // 5. Enforce the event's attendance time window.
    const now = Date.now();
    const eventStart = new Date(event.date).getTime();
    const eventEnd = eventStart + 2 * 60 * 60 * 1000;

    if (now < eventStart || now > eventEnd) {
      return NextResponse.json(
        { error: "Attendance is not available for this event right now." },
        { status: 400 },
      );
    }

    // 6. Validate the QR token against the active Redis session.
    // A token from an expired or replaced QR code will be rejected.
    const validToken = await validateAttendanceToken(eventId, token);

    if (!validToken) {
      return NextResponse.json(
        { error: "This QR code has expired. Please scan the latest QR code." },
        { status: 401 },
      );
    }

    // 7. Verify that this student is registered for the event.
    const registration = await prisma.registration.findUnique({
      where: {
        studentId_eventId: {
          studentId: user.id,
          eventId,
        },
      },
      select: {
        id: true,
        attended: true,
      },
    });

    if (!registration) {
      return NextResponse.json(
        { error: "You are not registered for this event." },
        { status: 403 },
      );
    }

    // 8. Prevent duplicate attendance using an atomic database update.
    // Only a registration that is still marked absent can be updated.
    const result = await prisma.registration.updateMany({
      where: {
        id: registration.id,
        studentId: user.id,
        eventId,
        attended: false,
      },
      data: {
        attended: true,
      },
    });

    // 9. Handle repeated scans without creating duplicate attendance.
    if (result.count === 0) {
      return NextResponse.json(
        {
          success: true,
          alreadyMarked: true,
          message: "Your attendance has already been recorded.",
          event: event.title,
        },
        { status: 200 },
      );
    }

    // 10. Return confirmation without exposing other student information.
    return NextResponse.json(
      {
        success: true,
        alreadyMarked: false,
        message: "Attendance marked successfully.",
        event: event.title,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store, private",
        },
      },
    );
  } catch (error) {
    // Redis/database failures must never result in assumed attendance.
    console.error("Student attendance check-in error:", error);

    return NextResponse.json(
      { error: "Unable to verify attendance. Please try again." },
      { status: 503 },
    );
  }
}
