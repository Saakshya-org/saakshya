import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/auth";
import { Role } from "@prisma/client";

/**
 * @swagger
 * /api/student/submissions:
 *   get:
 *     summary: Get student submissions
 *     description: Returns certificate submissions with approval status for the logged-in student.
 *     tags:
 *       - Student
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Submissions fetched successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       500:
 *         description: Internal server error
 */
export async function GET() {
  try {
    const user = await getUserFromToken();

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    if (user.role !== Role.STUDENT) {
      return NextResponse.json(
        { error: "Only students can view submissions" },
        { status: 403 }
      );
    }

    const submissions = await prisma.certificate.findMany({
      where: {
        studentId: user.id,
      },
      select: {
        id: true,
        title: true,
        type: true,
        date: true,
        csHours: true,
        status: true,
        mentorFeedback: true,
        uploadedAt: true,
        reviewedAt: true,
      },
      orderBy: {
        uploadedAt: "desc",
      },
    });

    const formattedSubmissions = submissions.map((submission) => ({
      eventId: submission.id,
      title: submission.title,
      club: "External / Certificate Submission",
      date: submission.date,
      type: submission.type,
      csHours: submission.csHours,
      status: submission.status,
      mentorFeedback: submission.mentorFeedback,
      uploadedAt: submission.uploadedAt,
      reviewedAt: submission.reviewedAt,
    }));

    return NextResponse.json(
      formattedSubmissions,
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in GET /api/student/submissions:", error);

    return NextResponse.json(
      { error: "Failed to fetch submissions" },
      { status: 500 }
    );
  }
}