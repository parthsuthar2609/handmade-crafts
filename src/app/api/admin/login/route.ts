import { NextResponse } from "next/server";
import { ADMIN_COOKIE, login, sessionCookieOptions } from "@/lib/admin-auth";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { name?: unknown; password?: unknown } | null;
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (!name || !password || password.length > 200) {
    return NextResponse.json({ ok: false, message: "Enter your name and password." }, { status: 422 });
  }

  try {
    const result = await login(name, password);
    if (!result.ok) {
      const locked = result.reason === "locked";
      return NextResponse.json(
        { ok: false, message: locked ? "Too many attempts. Try again in 15 minutes." : "Wrong name or password." },
        { status: locked ? 429 : 401 },
      );
    }
    const response = NextResponse.json({ ok: true, message: "Signed in." });
    response.cookies.set(ADMIN_COOKIE, result.token, sessionCookieOptions());
    return response;
  } catch (error) {
    console.error("Admin login failed:", error);
    return NextResponse.json({ ok: false, message: "Sign-in is unavailable right now." }, { status: 503 });
  }
}
