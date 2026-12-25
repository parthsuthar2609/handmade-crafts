import "server-only";
import mongoose from "mongoose";

/**
 * LEARN: Connecting to MongoDB from Next.js.
 *
 * In development, Next.js reloads your code on every save. If each reload opened a NEW
 * database connection, you'd quickly run out of connections. So we cache the connection
 * on `globalThis` (which survives reloads) and reuse it.
 */

declare global {
  var __mongooseCache: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } | undefined;
}

const cache = (globalThis.__mongooseCache ??= { conn: null, promise: null });

export class DatabaseNotConfiguredError extends Error {}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI);
}

export async function connectToDatabase(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new DatabaseNotConfiguredError("MONGODB_URI is not set.");

  if (cache.conn) return cache.conn;
  // Store the *promise* so two requests arriving together share one connection attempt.
  cache.promise ??= mongoose.connect(uri, { bufferCommands: false, serverSelectionTimeoutMS: 8000 });
  try {
    cache.conn = await cache.promise;
  } catch (error) {
    cache.promise = null; // allow a retry on the next request
    throw error;
  }
  return cache.conn;
}
