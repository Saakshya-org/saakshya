import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/auth";
import { Role } from "@prisma/client";

/**
 * @swagger
 * /api/users/assign-mentor:
 *   patch:
 *     summary: Assign mentor to student
 *     description: Assigns a mentor to a student. Only mentors can access this endpoint.
 *     tags:
 *       - Users
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - mentorId
 *             properties:
 *               studentId:
 *                 type: number
 *                 example: 1
 *               mentorId:
 *                 type: number
 *                 example: 3
 *     responses:
 *       200:
 *         description: Mentor assigned successfully
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Student or mentor not found
 *       500:
 *         description: Internal server error
 */
export async function PATCH(req: Request) {
  try {
    const currentUser = await getUserFromToken();

    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (currentUser.role !== Role.MENTOR) {
      return NextResponse.json(
        { error: "Only mentors can assign mentors to students" },
        { status: 403 }
      );
    }

    const body = await req.json();

    const studentId = Number(body.studentId);
    const mentorId = Number(body.mentorId);

    if (!studentId || !mentorId) {
      return NextResponse.json(
        { error: "studentId and mentorId are required" },
        { status: 400 }
      );
    }

    if (Number.isNaN(studentId) || Number.isNaN(mentorId)) {
      return NextResponse.json(
        { error: "studentId and mentorId must be valid numbers" },
        { status: 400 }
      );
    }

    if (studentId === mentorId) {
      return NextResponse.json(
        { error: "Student and mentor cannot be the same user" },
        { status: 400 }
      );
    }

    const student = await prisma.user.findUnique({
      where: { id: studentId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }

    if (student.role !== Role.STUDENT) {
      return NextResponse.json(
        { error: "Selected user is not a student" },
        { status: 400 }
      );
    }

    const mentor = await prisma.user.findUnique({
      where: { id: mentorId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    if (!mentor) {
      return NextResponse.json({ error: "Mentor not found" }, { status: 404 });
    }

    if (mentor.role !== Role.MENTOR) {
      return NextResponse.json(
        { error: "Selected user is not a mentor" },
        { status: 400 }
      );
    }

    const updatedStudent = await prisma.user.update({
      where: { id: studentId },
      data: {
        mentorId,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        mentorId: true,
        mentor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return NextResponse.json(
      {
        message: "Mentor assigned successfully",
        student: updatedStudent,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in PATCH /api/users/assign-mentor:", error);

    return NextResponse.json(
      { error: "Failed to assign mentor" },
      { status: 500 }
    );
  }
}