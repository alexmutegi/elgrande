import { cookies } from "next/headers";
import bcrypt from "bcryptjs";

// Dynamic import to avoid Edge runtime issues
let prisma: any;
async function getPrisma() {
  if (!prisma) {
    const { prisma: prismaClient } = await import("@/lib/db/prisma");
    prisma = prismaClient;
  }
  return prisma;
}

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: "ADMIN" | "MANAGER" | "USER";
}

const SESSION_COOKIE_NAME = "elgrande_session";
const SESSION_MAX_AGE = 60 * 60 * 24; // 24 hours

export async function createSession(userId: string): Promise<string> {
  const sessionToken = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE * 1000);

  // In a real app, you'd store sessions in a database
  // For simplicity, we'll use a signed cookie with user ID
  return sessionToken;
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);

  if (!sessionCookie?.value) {
    return null;
  }

  try {
    // In production, verify the session token signature
    const userId = sessionCookie.value;
    const prismaClient = await getPrisma();
    const user = await prismaClient.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
      },
    });

    if (!user || !user.isActive) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role as "ADMIN" | "MANAGER" | "USER",
    };
  } catch (error) {
    console.error("Session error:", error);
    return null;
  }
}

export async function setSessionCookie(userId: string) {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_MAX_AGE,
    path: "/",
  });
}

export async function deleteSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}
