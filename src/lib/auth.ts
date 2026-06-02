import jwt, { JwtPayload } from "jsonwebtoken";
import { cookies } from "next/headers";
import { JWT_SECRET } from "./config";

/*
This function retrieves the JWT token from the cookies, 
verifies it using the secret key, and returns the decoded user information 
(id, email, role) if the token is valid. If the token is missing or invalid, 
it returns null. This can be used in your Next.js components or API routes to 
get the authenticated user's information based on the token stored in the cookies.
*/

export async function getUserFromToken() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    return {
      id: decoded.id as number,
      email: decoded.email as string,
      role: decoded.role as string,
    };

  } catch {
    return null;
  }
}