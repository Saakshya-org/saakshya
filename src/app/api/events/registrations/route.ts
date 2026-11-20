import { NextResponse } from "next/server";
import { getUserFromToken } from "@/lib/auth";

import { isScheduleActive } from "@/lib/event-schedule";

/*
    What this page does:
    - This API route allows club users to fetch registrations for their events.
    - If no eventId is provided, it returns all events that are currently unlocked for the club (i.e., events that are happening now).
    - If an eventId is provided, it returns the registrations for that specific event, allowing the club to view which students have registered and mark attendance later.
*/

import prisma from "@/lib/prisma";

// API route to fetch registrations for a specific event (so that club can view it to mark attendance later)
export async function GET(req: Request) {
    try {
        const user = await getUserFromToken();

        if (!user || user.role !== "CLUB") {
            return NextResponse.json(
                { error: "Unauthorized: Only club users can view registrations" },
                { status: 403 } // Forbidden
            );
        }
        

        const { searchParams } = new URL(req.url); // Extract search parameters from the request URL

        // If no eventId is provided, return all events that are currently unlocked for the club
        const eventIdParam = searchParams.get("eventId"); // Get the eventId parameter as a string
        if (!eventIdParam) {
            const events = await prisma.event.findMany({
                where: {
                    clubId: user.id,
                },
                include: {
                    schedules: true,
                },
                orderBy: {
                    date: "asc",
                },
            });

            const now = new Date();

            const unlockedEvents = events.filter((event) =>
                isScheduleActive(event.schedules, now)
            );

            return NextResponse.json({
                events: unlockedEvents,
            });
        }

        // if eventId is provided, fetch registrations for that specific event
        const eventId = Number(eventIdParam);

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