import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/auth";
import { CertificateStatus, Role } from "@prisma/client";

/**
 * @swagger
 * /api/student/pending-approvals:
 *   get:
 *     summary: Get pending approvals count
 *     description: Returns pending certificate approval count for the logged-in student.
 *     tags:
 *       - Student
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Pending approvals count fetched successfully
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
        { error: "Only students can view pending approvals" },
        { status: 403 }
      );
    }

    const pendingCount = await prisma.certificate.count({
      where: {
        studentId: user.id,
        status: CertificateStatus.PENDING,
      },
    });

    return NextResponse.json(
      { pendingCount },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in GET /api/student/pending-approvals:", error);

    return NextResponse.json(
      { error: "Failed to fetch pending approvals" },
      { status: 500 }
    );
  }
}