
import { NextResponse } from "next/server";
import { getUserFromToken } from "@/lib/auth";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
    try {
        // Authenticate the current user.
        const user = await getUserFromToken();

        if (!user) {
        return NextResponse.json(
            { error: "Unauthorized" },
            { status: 401 },
        );
        }

        // Only mentors can access this endpoint.
        if (user.role !== "MENTOR") {
        return NextResponse.json(
            { error: "Only mentors can view assigned student submissions" },
            { status: 403 },
        );
        }

        // Fetch submissions only from students assigned to this mentor.
        const submissions = await prisma.submission.findMany({
        where: {
            student: {
            is: {
                mentorId: user.id,
                role: "STUDENT",
            },
            },
        },
        orderBy: {
            submittedAt: "desc",
        },
        select: {
            id: true,
            category: true,
            gpSubCategory: true,
            title: true,
            description: true,
            details: true,
            status: true,
            mentorFeedback: true,
            submittedAt: true,
            reviewedAt: true,

            student: {
            select: {
                id: true,
                name: true,
                rollNumber: true,
                email: true,
            },
            },

            files: {
            select: {
                id: true,
                fileType: true,
                originalName: true,
                mimeType: true,
                size: true,
                uploadedAt: true,
            },
            orderBy: {
                uploadedAt: "asc",
            },
            },
        },
        });

        return NextResponse.json(
        { submissions },
        {
            headers: {
            "Cache-Control": "private, no-store, max-age=0",
            },
        },
        );
    } catch (error) {
        console.error("Error fetching mentor submissions:", error);

        return NextResponse.json(
        { error: "Failed to fetch submissions" },
        { status: 500 },
        );
    }
}
