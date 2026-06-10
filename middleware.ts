import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose"; 

// Middleware to protect routes and ensure the user is authenticated
// NextJS automatically applies this middleware to all routes in the same directory and subdirectories
export async function middleware(req: NextRequest) {
    const token = req.cookies.get("token")?.value; 
    const pathname = req.nextUrl.pathname; // Get the path of the request

    // If the user is not authenticated and trying to access a protected route, redirect to login
    if (!token) {
        return NextResponse.redirect(new URL("/login", req.url));
    }

    try {
        const secret = new TextEncoder().encode(
            process.env.JWT_SECRET! // Ensure JWT_SECRET is defined in your environment variables
        );

        const { payload } = await jwtVerify(token, secret); // Verify the token and extract the payload

        const role = payload.role as string; // Extract the user's role from the token payload

        // Role-based access control
        if (
            pathname.startsWith("/dashboard/student") &&
            role !== "STUDENT"
        ) {
            return NextResponse.redirect(new URL("/login", req.url));
        }

        if (
            pathname.startsWith("/dashboard/club") &&
            role !== "CLUB"
        ) {
            return NextResponse.redirect(new URL("/login", req.url));
        }

        if (
            pathname.startsWith("/dashboard/mentor") &&
            role !== "MENTOR"
        ) {
            return NextResponse.redirect(new URL("/login", req.url));
        }

        return NextResponse.next(); // Allow the request to proceed if the token is valid and the role matches
    } catch {
        return NextResponse.redirect(new URL("/login", req.url)); // Redirect to login if token verification fails
    }
}

// Apply this middleware to all routes under /dashboard
export const config = {
    matcher: [
        "/dashboard/:path*",
    ],
};