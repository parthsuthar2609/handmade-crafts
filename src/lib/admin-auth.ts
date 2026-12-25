import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { connectToDatabase } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import { AdminModel } from "@/models/Admin";
import { AdminSessionModel } from "@/models/AdminSession";

export const ADMIN_COOKIE = "admin_session";
export const SESSION_SECONDS = 60 * 60 * 8; // 8 hours
const MAX_ATTEMPTS = 5;
const LOCK_MS = 15 * 60 * 1000;

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");
// Checked when the name is unknown, so both cases take about the same time.
const DUMMY_HASH = hashPassword(randomBytes(16).toString("hex"));

export type LoginResult = { ok: true; token: string } | { ok: false; reason: "invalid" | "locked" };

export async function login(name: string, password: string): Promise<LoginResult> {
  await connectToDatabase();
  const now = new Date();

  // Count the attempt before checking it, so many parallel guesses can't slip past the limit.
  const admin = await AdminModel.findOneAndUpdate(
    { name, failedAttempts: { $lt: MAX_ATTEMPTS }, $or: [{ lockedUntil: null }, { lockedUntil: { $lte: now } }] },
    { $inc: { failedAttempts: 1 } },
    { returnDocument: "after" },
  ).lean();

  if (!admin) {
    verifyPassword(password, DUMMY_HASH);
    const exists = await AdminModel.exists({ name });
    return { ok: false, reason: exists ? "locked" : "invalid" };
  }

  if (!verifyPassword(password, admin.passwordHash)) {
    if (admin.failedAttempts >= MAX_ATTEMPTS) {
      await AdminModel.updateOne({ name }, { failedAttempts: 0, lockedUntil: new Date(now.getTime() + LOCK_MS) });
    }
    return { ok: false, reason: "invalid" };
  }

  await AdminModel.updateOne({ name }, { failedAttempts: 0, $unset: { lockedUntil: 1 } });
  return { ok: true, token: await startSession(name) };
}

async function startSession(name: string): Promise<string> {
  const token = randomBytes(32).toString("hex");
  await AdminSessionModel.create({ tokenHash: hashToken(token), name, expiresAt: new Date(Date.now() + SESSION_SECONDS * 1000) });
  return token;
}

export const sessionCookieOptions = () => ({
  httpOnly: true,
  sameSite: "strict" as const,
  secure: process.env.NODE_ENV === "production",
  maxAge: SESSION_SECONDS,
  path: "/",
});

export async function adminExists(): Promise<boolean> {
  await connectToDatabase();
  return Boolean(await AdminModel.exists({}));
}

/** Creates the only admin and signs them in. Returns null if one already exists. */
export async function createFirstAdmin(name: string, password: string): Promise<string | null> {
  if (await adminExists()) return null;
  try {
    await AdminModel.create({ name, passwordHash: hashPassword(password) });
  } catch (error) {
    if ((error as { code?: number }).code === 11000) return null; // someone else got there first
    throw error;
  }
  return startSession(name);
}

export async function logout(token: string): Promise<void> {
  await connectToDatabase();
  await AdminSessionModel.deleteOne({ tokenHash: hashToken(token) });
}

/** The signed-in admin, or null. Every admin page and admin API route must call this. */
export async function getAdmin(): Promise<{ name: string } | null> {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!token) return null;
  await connectToDatabase();
  const session = await AdminSessionModel.findOne({ tokenHash: hashToken(token), expiresAt: { $gt: new Date() } }).lean();
  return session ? { name: session.name } : null;
}
