import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@/lib/config";
import prisma from "@/lib/prisma";

import { loginRateLimit } from "@/lib/rateLimit";

// This endpoint handles user login. It checks the provided email and 
// password, and if valid, generates a JWT token and sets it as an 
// HTTP-only cookie in the response.
/**
 * @swagger
 * /api/login:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Login a user
 *     description: Authenticates a user using their email and password.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: student@ncuindia.edu
 *               password:
 *                 type: string
 *                 example: myPassword123
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid email or password
 *       500:
 *         description: Internal server error
 */

export async function POST(req: Request) {
  try {

    // Get client IP for rate limiting
    const ip = req.headers.get("x-forwarded-for") ?? "anonymous";

    const { success } = await loginRateLimit.limit(ip);

    if (!success) {
      return NextResponse.json(
        { error: "Too many login attempts. Please try again later." }, 
        { status: 429 });
    }

    // Extract email and password from request body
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
