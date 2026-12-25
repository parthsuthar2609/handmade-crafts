import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, logout } from "@/lib/admin-auth";

export async function POST() {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  try {
    if (token) await logout(token);
  } catch (error) {
    console.error("Admin logout failed:", error);
    return NextResponse.json({ ok: false, message: "Couldn't sign out. Please try again." }, { status: 503 });
  }
  const response = NextResponse.json({ ok: true, message: "Signed out." });
  response.cookies.delete(ADMIN_COOKIE);
  return response;
}
