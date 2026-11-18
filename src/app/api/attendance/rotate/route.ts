import { NextResponse } from "next/server";
import { getUserFromToken } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { rotateAttendanceToken } from "@/lib/attendance-session";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const user = await getUserFromToken();

    if (!user || user.role !== "CLUB") {
      return NextResponse.json({ error: "Unauthorized." }, { status: 403 });
    }

    const origin = request.headers.get("origin");
    const host = request.headers.get("host");

    if (!origin || !host || new URL(origin).host !== host) {
      return NextResponse.json(
        { error: "Invalid request origin." },
        { status: 403 },
      );
    }

    const body = await request.json().catch(() => null);
    const eventId = Number(body?.eventId);

    if (!Number.isSafeInteger(eventId) || eventId <= 0) {
      return NextResponse.json({ error: "Invalid event ID." }, { status: 400 });
    }

    const event = await prisma.event.findFirst({
      where: {
        id: eventId,
        clubId: user.id,
      },
      select: {
        id: true,
        date: true,
      },
    });

    if (!event) {
      return NextResponse.json(
        { error: "Event not found or access denied." },
        { status: 404 },
      );
    }

    const now = Date.now();
    const start = new Date(event.date).getTime();
    const end = start + 2 * 60 * 60 * 1000;

    if (now < start || now > end) {
      return NextResponse.json(
        { error: "Event is outside its attendance window." },
        { status: 400 },
      );
    }

    const token = await rotateAttendanceToken(eventId, user.id);

    return NextResponse.json(
      { success: true, token },
      {
        headers: {
          "Cache-Control": "no-store, private",
        },
      },
    );
  } catch (error) {
    console.error("QR rotation error:", error);

    return NextResponse.json(
      { error: "Unable to rotate QR token." },
      { status: 503 },
    );
  }
}
