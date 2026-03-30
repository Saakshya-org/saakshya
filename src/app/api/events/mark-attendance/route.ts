import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getUserFromToken } from "@/lib/auth";

/*
    What this page does:
    - This API route allows club users to mark attendance for their events.
    - It expects an eventId and a list of studentIds in the request body.
    - It checks if the event belongs to the club user and if the current time 
        is within the event's time window before marking attendance.

*/ 

const prisma = new PrismaClient();

// API route to mark attendance for an event
export async function POST(request: Request) {
    try {
        const user = getUserFromToken(request);

        if (!user || user.role !== "CLUB") {
            return NextResponse.json(
                { error: "Unauthorized: Only club users can mark attendance" },
                { status: 403 } // Forbidden
            );
        }

        const { eventId, studentIds } = await request.json() as {
            eventId: number;
            studentIds: number[];
        };

        if (!eventId || !studentIds || studentIds.length === 0) {
            return NextResponse.json(
                { error: "Missing required fields: eventId and studentId" },
                { status: 400 } // Bad Request
            );
        }

        // Check if the event exists and belongs to the club user
        const event = await prisma.event.findUnique({
            where: { id: eventId },
        });

        if (!event || event.clubId !== user.id) {
            return NextResponse.json(
                { error: "You do not have permission to mark attendance for this event" },
                { status: 403 }
            );
        }

        const now = new Date();
        const start = new Date(event.date);
        const end = new Date(start.getTime() + 2 * 60 * 60 * 1000); // Assuming a 2-hour event duration

        if (now < start || now > end) {
            return NextResponse.json(
                { error: "Attendance can only be marked during the event time window" },
                { status: 400 }
            );
        }

        // Mark attendance
        await prisma.registration.updateMany({
            where: {
                eventId,
                studentId: { in: studentIds },
                attended: false, // Only update registrations that haven't been marked as attended yet
            },
            data: {
                attended: true,
            },
        });

        return NextResponse.json({ message: "Attendance marked successfully" });
    } catch (error) {
        console.error("Error marking attendance:", error);
        return NextResponse.json(
            { error: "Failed to mark attendance" },
            { status: 500 }
        );
    }
}