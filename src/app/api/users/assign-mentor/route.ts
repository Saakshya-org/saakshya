import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/auth";
import { Role } from "@prisma/client";

export async function PATCH(req: Request) {
  try {
    const currentUser = await getUserFromToken();

    if (!currentUser) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    if (currentUser.role !== Role.MENTOR) {
      return NextResponse.json(
        { error: "Only mentors can assign mentors to students" },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { studentId, mentorId } = body;

    if (!studentId || !mentorId) {
      return NextResponse.json(
        { error: "studentId and mentorId are required" },
        { status: 400 }
      );
    }

    if (typeof studentId !== "number" || typeof mentorId !== "number") {
      return NextResponse.json(
        { error: "studentId and mentorId must be numbers" },
        { status: 400 }
      );
    }

    const student = await prisma.user.findUnique({
      where: { id: studentId },
    });

    if (!student) {
      return NextResponse.json(
        { error: "Student not found" },
        { status: 404 }
      );
    }

    if (student.role !== Role.STUDENT) {
      return NextResponse.json(
        { error: "Selected user is not a student" },
        { status: 400 }
      );
    }

    const mentor = await prisma.user.findUnique({
      where: { id: mentorId },
    });

    if (!mentor) {
      return NextResponse.json(
        { error: "Mentor not found" },
        { status: 404 }
      );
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