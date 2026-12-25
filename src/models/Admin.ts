import "server-only";
import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const adminSchema = new Schema(
  {
    // A fixed id: the database itself refuses a second admin, even if two requests arrive together.
    _id: { type: String, default: "owner" },
    name: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    failedAttempts: { type: Number, default: 0 },
    lockedUntil: { type: Date },
  },
  { timestamps: true },
);

export type AdminDocument = InferSchemaType<typeof adminSchema>;

export const AdminModel: Model<AdminDocument> =
  (mongoose.models.Admin as Model<AdminDocument>) || mongoose.model<AdminDocument>("Admin", adminSchema);
