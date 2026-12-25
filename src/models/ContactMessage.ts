import "server-only";
import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const contactMessageSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    emailSent: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export type ContactMessageDocument = InferSchemaType<typeof contactMessageSchema>;

export const ContactMessageModel: Model<ContactMessageDocument> =
  (mongoose.models.ContactMessage as Model<ContactMessageDocument>) ||
  mongoose.model<ContactMessageDocument>("ContactMessage", contactMessageSchema);
