import { NextResponse } from "next/server";
import { PrismaClient, Role } from "@prisma/client";
import { getUserFromToken } from "@/lib/auth";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const user = await getUserFromToken();

    if (!user || user.role !== Role.MENTOR) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Fetch all students assigned to this mentor
    const mentees = await prisma.user.findMany({
      where: {
        mentorId: user.id,
        role: Role.STUDENT,
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    return NextResponse.json({ mentees });
  } catch (error) {
    console.error("Error fetching mentees:", error);
    return NextResponse.json(
      { error: "Failed to fetch mentees" },
      { status: 500 }
    );
  }
}
