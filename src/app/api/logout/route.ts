import { NextResponse } from 'next/server';

// Handle user logout by clearing the authentication cookie

export async function POST() {

    const response = NextResponse.json(
        {
            message: "Logout successful",
        },
        {
            status: 200,
        }
    );

    response.cookies.set("token", "", {
        httpOnly: true,
        expires: new Date(0), // Set the cookie to expire in the past to effectively delete it
        path: "/", // Ensure the cookie is cleared for all paths
    });

    return response;
}