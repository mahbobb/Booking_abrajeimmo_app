import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { prisma } from "./prisma";

interface JwtPayload {
  userId: number;
}

export async function getCurrentUser() {
  // ⚠️ Depuis Next.js 14+, cookies() doit être AWAIT
  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;
  if (!token) return null;

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "dev-secret"
    ) as JwtPayload;

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    return user;
  } catch (error) {
    console.error("❌ Invalid token:", error);
    return null;
  }
}
