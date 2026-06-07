import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getUserFromToken } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { Role } from "@prisma/client";

// Fetch all users
// Only mentors can access this endpoint
export async function GET() {
  const user = await getUserFromToken();

  if (!user || user.role !== Role.MENTOR) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const users = await prisma.user.findMany();

  return NextResponse.json(users, { status: 200 });
}

// Create a new user with hashed password
export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { name, email, password, role } = data;

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: role ? (role.toUpperCase() as Role) : Role.STUDENT,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    console.error("Error in POST /api/users:", error);

    return NextResponse.json(
      { error: "Invalid JSON or database issue" },
      { status: 500 }
    );
  }
}

// Delete user
// Only mentors can delete users
export async function DELETE(req: Request) {
  try {
    const user = await getUserFromToken();

    if (!user || user.role !== Role.MENTOR) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await req.json();

    if (!id || typeof id !== "number") {
      return NextResponse.json({ error: "Valid user id is required" }, { status: 400 });
    }

    await prisma.user.delete({
      where: { id },
    });

    return NextResponse.json(
      { message: "User deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in DELETE /api/users:", error);

    return NextResponse.json(
      { error: "Failed to delete user" },
      { status: 500 }
    );
  }
}