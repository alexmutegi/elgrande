import { getSession } from "./session";
import { NextResponse } from "next/server";

export async function requireAuth() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return session;
}

export async function requireAdmin() {
  const session = await requireAuth();
  if (session instanceof NextResponse) return session;
  
  if (session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden - Admin access required" }, { status: 403 });
  }
  return session;
}

export async function requireAdminOrManager() {
  const session = await requireAuth();
  if (session instanceof NextResponse) return session;
  
  if (session.role !== "ADMIN" && session.role !== "MANAGER") {
    return NextResponse.json({ error: "Forbidden - Admin or Manager access required" }, { status: 403 });
  }
  return session;
}
