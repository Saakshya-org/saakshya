import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getUserFromToken } from "@/lib/auth";

const prisma = new PrismaClient(); // Prisma Client instance for database interactions

export async function GET(req: Request){
    try {
        const user = getUserFromToken(req);

        if (!user || user.role !== "CLUB") {
            return NextResponse.json(
                { error: "Unauthorized: Only club users can view registrations" },
                { status: 403 } // Forbidden
            );
        }
        
        const { searchParams } = new URL(req.url); // Extract search parameters from the request URL
        const eventId = Number(searchParams.get("eventId")); // Get the eventId from the search parameters

        if (!eventId) {
            return NextResponse.json(
                { error: "Missing required field: eventId" },
                { status: 400 } // Bad Request
            );
        }

        // Ensure the club owns the event
        const event = await prisma.event.findUnique({
            where: { id: eventId },
        });


        if (!event || event.clubId !== user.id) {
            return NextResponse.json(
                { error: "You do not have permission to view registrations for this event" },
                { status: 403 }
            );
        }

        // Fetch registrations for the specified event
        const registrations = await prisma.registration.findMany({
            where: { eventId },
            include: {
                student: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
        });

        return NextResponse.json({ registrations });
    } catch (error) {
        console.error("Error fetching registrations:", error);
        return NextResponse.json(
            { error: "Failed to fetch registrations" },
            { status: 500 }
        );
    }
}