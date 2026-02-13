import { NextResponse } from "next/server";
import { deleteSessionCookie } from "@/lib/auth/session";

export const runtime = "nodejs";

export async function POST() {
  await deleteSessionCookie();
  return NextResponse.json({ message: "Logged out successfully" });
}
