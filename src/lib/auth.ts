import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.JWT_SECRET || "mysecretkey";

export function getUserFromToken(request: Request) {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;

  const token = authHeader.split(" ")[1];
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