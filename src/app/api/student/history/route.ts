import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getUserFromToken } from "@/lib/auth";

const prisma = new PrismaClient();

// API route to fetch a student's event history (past events they have registered for)
export async function GET(req: Request) {
    try {
        const user = getUserFromToken(req);

        if (!user || user.role !== "STUDENT") {
            return NextResponse.json(
                { error: "Unauthorized: Only student users can view event history" },
                { status: 403 } // Forbidden
            );
        }

        // Fetch all registrations for the authenticated student where attended is true, and include event and club details
        const registrations = await prisma.registration.findMany({
            where: { 
                studentId: user.id,
                attended: true,
            },
            include: {
                event: {
                    include: {
                        club:{
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                    },
                },
            },
            orderBy: {
                event: {
                    date: "desc",
                },
            },
        });

        // Map the registrations to a more user-friendly format for the response
        const csHistory = registrations
        .filter((r) => r.event.type === "CS")
        .map((r) => ({
            eventId: r.event.id,
            title: r.event.title,
            date: r.event.date,
            csHours: r.event.csHours,
            club: r.event.club.name,
        }));
        const gpHistory = registrations
        .filter((r) => r.event.type === "GP")
        .map((r) => ({
            eventId: r.event.id,
            title: r.event.title,
            date: r.event.date,
            club: r.event.club.name,
        }));

        return NextResponse.json({ 
            csHistory,
            gpHistory,
        });
    } catch (error) {
        console.error("Error fetching event history:", error);
        return NextResponse.json(
            { error: "Failed to fetch event history" },
            { status: 500 } // Internal Server Error
        );
    }
}
