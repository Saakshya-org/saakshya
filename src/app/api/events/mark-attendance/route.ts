import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getUserFromToken } from "@/lib/auth";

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

        // Mark attendance
        await prisma.registration.updateMany({
            where: {
                eventId,
                studentId: { in: studentIds },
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