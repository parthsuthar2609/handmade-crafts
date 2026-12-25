import "server-only";
import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const adminSessionSchema = new Schema({
  // Only a hash of the cookie value is stored.
  tokenHash: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  // MongoDB deletes the record by itself once this time passes.
  expiresAt: { type: Date, required: true, expires: 0 },
});

export type AdminSessionDocument = InferSchemaType<typeof adminSessionSchema>;

export const AdminSessionModel: Model<AdminSessionDocument> =
  (mongoose.models.AdminSession as Model<AdminSessionDocument>) ||
  mongoose.model<AdminSessionDocument>("AdminSession", adminSessionSchema);
