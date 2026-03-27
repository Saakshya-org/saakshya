import { NextResponse } from "next/server";
import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import { getUserFromToken } from "@/lib/auth";

const prisma = new PrismaClient();

// Fetch all users
// Only mentors can access this endpoint
export async function GET(req: Request) {
  const user = await getUserFromToken(req); // Ensure the user is authenticated

  if (!user || user.role !== Role.MENTOR) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  const users = await prisma.user.findMany();

  return new Response(JSON.stringify(users), { status: 200 });
}

// Create a new user (with hashed password)
export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { name, email, password, role } = data;

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: role ? role.toUpperCase() as Role : Role.STUDENT,
      },
      select: { id: true, name: true, email: true, role: true },
    });

    return NextResponse.json(user);
  } catch (error) {
    console.error("Error in POST /api/users:", error);
    return NextResponse.json({ error: "Invalid JSON or DB issue" }, { status: 500 });
  }
}

// Delete user
export async function DELETE(req: Request) {

  const user = getUserFromToken(req); // Ensure the user is authenticated

  if (!user || user.role !== Role.MENTOR) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  const { id } = await req.json(); // Expecting { id: number } in the request body
  
  await prisma.user.delete({
    where: { id},
  });

  return NextResponse.json({ message: "User deleted successfully" }), { status: 200};
}
