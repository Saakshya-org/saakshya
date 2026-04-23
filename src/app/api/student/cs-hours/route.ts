import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getUserFromToken } from "@/lib/auth";

const prisma = new PrismaClient();

export async function GET(req: Request) {
    const user = await getUserFromToken();

    if (!user || user.role !== "STUDENT") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const registrations = await prisma.registration.findMany({
        where: {
            studentId: user.id,
            attended: true,
        },
        include: {
            event: {
            select: { csHours: true },
            },
        },
    });

    const totalCS = registrations.reduce(
        (sum, r) => sum + (r.event.csHours || 0),
        0
    );

    return NextResponse.json({ totalCS });
}