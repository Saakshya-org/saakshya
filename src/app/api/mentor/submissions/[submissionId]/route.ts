
import { NextRequest, NextResponse } from "next/server";
import { getUserFromToken } from "@/lib/auth";
import prisma from "@/lib/prisma";

const allowedStatuses = [
    "APPROVED",
    "REJECTED",
    "NEEDS_REVISION",
] as const;

type ReviewStatus = (typeof allowedStatuses)[number];

export async function PATCH(
    request: NextRequest,
    context: { params: Promise<{ submissionId: string }> },
    ) {
    try {
        const user = await getUserFromToken();

        if (!user) {
        return NextResponse.json(
            { error: "Unauthorized" },
            { status: 401 },
        );
        }

        if (user.role !== "MENTOR") {
        return NextResponse.json(
            { error: "Only mentors can review submissions" },
            { status: 403 },
        );
        }

        const { submissionId } = await context.params;
        const id = Number(submissionId);

        if (!Number.isInteger(id) || id <= 0) {
        return NextResponse.json(
            { error: "Invalid submission ID" },
            { status: 400 },
        );
        }

        const body = await request.json();
        const { status, mentorFeedback } = body;

        if (!allowedStatuses.includes(status as ReviewStatus)) {
        return NextResponse.json(
            { error: "Invalid review decision" },
            { status: 400 },
        );
        }

        if (
        status !== "APPROVED" &&
        (typeof mentorFeedback !== "string" || !mentorFeedback.trim())
        ) {
        return NextResponse.json(
            { error: "Feedback is required for this decision" },
            { status: 400 },
        );
        }

        // Confirm that this submission belongs to a student
        // assigned to the currently logged-in mentor.
        const submission = await prisma.submission.findFirst({
        where: {
            id,
            student: {
            is: {
                mentorId: user.id,
                role: "STUDENT",
            },
            },
        },
        select: {
            id: true,
            status: true,
        },
        });

        if (!submission) {
        return NextResponse.json(
            { error: "Submission not found or not assigned to you" },
            { status: 404 },
        );
        }

        if (
        submission.status === "APPROVED" ||
        submission.status === "REJECTED"
        ) {
        return NextResponse.json(
            { error: "This submission has already received a final decision" },
            { status: 409 },
        );
        }

        const updatedSubmission = await prisma.submission.update({
        where: {
            id: submission.id,
        },
        data: {
            status: status as ReviewStatus,
            mentorFeedback:
            typeof mentorFeedback === "string"
                ? mentorFeedback.trim() || null
                : null,
            reviewedAt: new Date(),
        },
        select: {
            id: true,
            status: true,
            mentorFeedback: true,
            reviewedAt: true,
        },
        });

        return NextResponse.json({
        message: "Submission review saved successfully",
        submission: updatedSubmission,
        });
    } catch (error) {
        console.error("Mentor submission review error:", error);

        return NextResponse.json(
        { error: "Failed to save submission review" },
        { status: 500 },
        );
    }
}
