import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getUserFromToken } from "@/lib/auth";

const prisma = new PrismaClient();

export async function GET() {
    const user = await getUserFromToken();

    if (!user || user.role !== "STUDENT") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const registrations = await prisma.registration.findMany({
        where: {
            studentId: user.id,
            attended: true,
            event: {
                type: "CS",
            }
        },
        include: {
            event: {
                select: { csHours: true },
            },
        },
    });

    // Sum up the CS hours from all attended events by adding the csHours field of each event
    // ignores null values (for non-CS events) by using the nullish coalescing operator (??) to treat them as 0
    const totalCS = registrations.reduce(
        (sum, r) => sum + (r.event.csHours ?? 0),
        0
    );

    return NextResponse.json({ totalCS });
}