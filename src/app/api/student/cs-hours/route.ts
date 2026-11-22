
import { NextResponse } from "next/server";
import { getUserFromToken } from "@/lib/auth";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
    try {
        const user = await getUserFromToken();

        if (!user || user.role !== "STUDENT") {
        return NextResponse.json(
            { error: "Unauthorized" },
            { status: 403 }
        );
        }

        // 1. Calculate CS hours from attended internal events.
        const registrations = await prisma.registration.findMany({
        where: {
            studentId: user.id,
            attended: true,
            event: {
            type: "CS",
            },
        },
        select: {
            event: {
            select: {
                csHours: true,
            },
            },
        },
        });

        const eventCSHours = registrations.reduce(
        (sum, registration) =>
            sum + (registration.event.csHours ?? 0),
        0
        );

        // 2. Fetch only approved external CS submissions.
        const approvedSubmissions = await prisma.submission.findMany({
        where: {
            studentId: user.id,
            category: "CS",
            status: "APPROVED",
        },
        select: {
            details: true,
        },
        });

        // 3. Add the hours claimed in those approved submissions.
        const externalCSHours = approvedSubmissions.reduce(
        (sum, submission) => {
            const details = submission.details as {
            hours?: unknown;
            };

            const hours = Number(details?.hours);

            return sum +
            (Number.isFinite(hours) && hours > 0 ? hours : 0);
        },
        0
        );

        // 4. Combine internal and approved external CS hours.
        const totalCS = eventCSHours + externalCSHours;

        return NextResponse.json(
        {
            totalCS,
            eventCSHours,
            externalCSHours,
        },
        {
            headers: {
            "Cache-Control": "private, no-store, max-age=0",
            },
        }
        );
    } catch (error) {
        console.error("Error calculating student CS hours:", error);

        return NextResponse.json(
        { error: "Failed to calculate CS hours" },
        { status: 500 }
        );
    }
}
