import { NextResponse } from "next/server";
import { ADMIN_COOKIE, createFirstAdmin, sessionCookieOptions } from "@/lib/admin-auth";

const ALREADY_EXISTS = "An admin already exists. No other account can be created.";

/** Creates the one and only admin. Refused for everyone once it exists. */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { name?: unknown; password?: unknown } | null;
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (name.length < 2 || name.length > 40) {
    return NextResponse.json({ ok: false, message: "Name must be 2 to 40 characters." }, { status: 422 });
  }
  if (password.length < 8 || password.length > 200) {
    return NextResponse.json({ ok: false, message: "Password must be at least 8 characters." }, { status: 422 });
  }

  try {
    const token = await createFirstAdmin(name, password);
    if (!token) return NextResponse.json({ ok: false, message: ALREADY_EXISTS }, { status: 403 });
    const response = NextResponse.json({ ok: true, message: "Admin created." });
    response.cookies.set(ADMIN_COOKIE, token, sessionCookieOptions());
    return response;
  } catch (error) {
    console.error("Admin setup failed:", error);
    return NextResponse.json({ ok: false, message: "Setup is unavailable right now." }, { status: 503 });
  }
}
