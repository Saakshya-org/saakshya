import { NextResponse } from 'next/server';

// Handle user logout by clearing the authentication cookie

/**
 * @swagger
 * /api/logout:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Logout the current user
 *     description: Clears the authentication token stored in the browser cookie.
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Logout successful
 *       500:
 *         description: Internal server error
 */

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