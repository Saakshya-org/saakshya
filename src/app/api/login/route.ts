import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@/lib/config";


const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ error: "Invalid password" }, { status: 401 });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    // Send response with user info and set cookie
    const response = NextResponse.json({
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

    // Set cookie instead of sending token
    response.cookies.set("token", token, {
      httpOnly: true,

      // In production, you should set secure: true to ensure cookies are only sent over HTTPS
      secure: process.env.NODE_ENV === "production", // Set secure flag in production
      
      sameSite: "strict", // Adjust as needed (strict, lax, none)
      path: "/",
      maxAge: 60 * 60, // 1 hour (matches your JWT)
    });

    return response;
  } catch (error) {
    console.error("Error in /api/login:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
