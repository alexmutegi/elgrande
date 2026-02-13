import { cookies } from "next/headers";

const SESSION_COOKIE_NAME = "elgrande_session";

// Edge-safe session helpers (no Prisma)
export async function getSessionCookie(): Promise<string | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);
  return sessionCookie?.value || null;
}

export async function setSessionCookie(userId: string) {
  const cookieStore = await cookies();
  const SESSION_MAX_AGE = 60 * 60 * 24; // 24 hours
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
