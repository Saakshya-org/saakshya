import jwt, { JwtPayload } from "jsonwebtoken";
import { cookies } from "next/headers";
import { JWT_SECRET } from "./config";

export type AuthUser = {
  id: number;
  email: string;
  role: string;
};

export async function getUserFromToken(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return null;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    if (!decoded.id || !decoded.email || !decoded.role) {
      return null;
    }

    return {
      id: Number(decoded.id),
      email: String(decoded.email),
      role: String(decoded.role),
    };
  } catch {
    return null;
  }
}