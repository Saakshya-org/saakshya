import jwt, { JwtPayload } from "jsonwebtoken";
import { cookies } from "next/headers";
import { JWT_SECRET } from "./config";

export type AuthUser = {
  id: number;
  email: string;
  role: string;
};

export async function getUserFromToken(): Promise<AuthUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return null;
    }

    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    const id = Number(decoded.id);
    const email = decoded.email;
    const role = decoded.role;

    if (!id || typeof email !== "string" || typeof role !== "string") {
      return null;
    }

    return {
      id,
      email,
      role,
    };
  } catch {
    return null;
  }
}