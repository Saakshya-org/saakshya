import { getUserFromToken } from "@/lib/auth";
import { PrismaClient } from "@prisma/client/extension";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req: Request, { params }: { params: {id: string} }) {
    try {
        const user = getUserFromToken(req);

        if (!user || user.role !== "STUDENT") {
                return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const studentId = Number(params.id);

        const student = await prisma.student.findUnique({
            where: { id: studentId },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
            },
        });

        if (!student || student.role !== "STUDENT") {
            return NextResponse.json(
                { error: "Student not found" },
                { status: 404 }
            );
        }

        const registrations = await prisma.registration.findMany({
            where: {
                studentId,
                attended: true,
            },
            include: {
                event: {
                    include: {
                        club: {
                            select: {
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

        const csHours = registrations.reduce(
            (sum: number, r: number) => sum + (r.event.csHours || 0),
            0
        );

        const csHistory = registrations
            .filter((r) => r.event.type === "CS")
            .map((r) => ({
                id: r.event.id,
                title: r.event.title,
                date: r.event.date,
                hours: r.event.csHours,
                club: r.event.club.name,
            }));

        const gpHistory = registrations
            .filter((r) => r.event.type === "GP")
            .map((r) => ({
                id: r.event.id,
                title: r.event.title,
                date: r.event.date,
                club: r.event.club.name,
            }));

        return NextResponse.json({
            student,
            csHours,
            totalEvents: registrations.length, 
            csHistory,
            gpHistory,
        });
    } catch (error) {
        console.error("Error fetching mentor student profile:", error);

        return NextResponse.json(
            { error: "Failed to fetch student data" },
            { status: 500 }
        );
    }
}