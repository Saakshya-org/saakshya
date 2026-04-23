import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

/*
This function retrieves the JWT token from the cookies, 
verifies it using the secret key, and returns the decoded user information 
(id, email, role) if the token is valid. If the token is missing or invalid, 
it returns null. This can be used in your Next.js components or API routes to 
get the authenticated user's information based on the token stored in the cookies.
*/

const SECRET_KEY = process.env.JWT_SECRET || "mysecretkey";

export async function getUserFromToken() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  try {
    const decoded = jwt.verify(token, SECRET_KEY) as {
      id: number;
      email: string;
      role: string;
    };
    return decoded;
  } catch {
    return null;
  }
}