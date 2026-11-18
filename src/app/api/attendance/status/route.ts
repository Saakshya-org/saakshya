import { NextResponse } from "next/server";
import { getUserFromToken } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { getAttendanceSession } from "@/lib/attendance-session";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    // 1. Authenticate the coordinator.
    const user = await getUserFromToken();

    if (!user || user.role !== "CLUB") {
      return NextResponse.json({ error: "Unauthorized." }, { status: 403 });
    }

    // 2. Read the event ID from query parameters.
    const { searchParams } = new URL(request.url);
    const eventId = Number(searchParams.get("eventId"));

    if (!Number.isSafeInteger(eventId) || eventId <= 0) {
      return NextResponse.json({ error: "Invalid event ID." }, { status: 400 });
    }

    // 3. Verify event ownership.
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
        { error: "Event not found or access denied." },
        { status: 404 },
      );
    }

    // 4. Retrieve the active Redis attendance session.
    const session = await getAttendanceSession(eventId);

    // 5. Retrieve registered students and their attendance status.
    const registrations = await prisma.registration.findMany({
      where: {
        eventId,
      },
      select: {
        id: true,
        attended: true,
        student: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        student: {
          name: "asc",
        },
      },
    });

    // 6. Calculate attendance statistics.
    const totalRegistered = registrations.length;

    const totalPresent = registrations.filter(
      (registration) => registration.attended,
    ).length;

    const totalAbsent = totalRegistered - totalPresent;

    // 7. Return the data required by the coordinator dashboard.
    return NextResponse.json(
      {
        success: true,

        event: {
          id: event.id,
          title: event.title,
          date: event.date,
        },

        session: {
          active: session?.active ?? false,
        },

        statistics: {
          totalRegistered,
          totalPresent,
          totalAbsent,
        },

        registrations: registrations.map((registration) => ({
          registrationId: registration.id,
          studentId: registration.student.id,
          name: registration.student.name,
          email: registration.student.email,

          // The current Prisma schema does not contain these fields.
          rollNumber: null,
          markedAt: null,

          status: registration.attended ? "PRESENT" : "ABSENT",
        })),
      },
      {
        headers: {
          "Cache-Control": "no-store, private",
        },
      },
    );
  } catch (error) {
    console.error("Attendance status error:", error);

    return NextResponse.json(
      { error: "Unable to retrieve attendance information." },
      { status: 503 },
    );
  }
}
