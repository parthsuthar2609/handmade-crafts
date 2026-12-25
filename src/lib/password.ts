import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

/**
 * Passwords are never stored. We store "salt:hash": a one-way scramble that can only be checked,
 * not turned back into the password. Used by the server only.
 */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const expected = Buffer.from(hash, "hex");
  const actual = scryptSync(password, salt, 64);
  return expected.length === actual.length && timingSafeEqual(actual, expected);
}
