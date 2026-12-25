import "server-only";
import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const subscriberSchema = new Schema(
  { email: { type: String, required: true, unique: true, lowercase: true, trim: true } },
  { timestamps: true },
);

export type SubscriberDocument = InferSchemaType<typeof subscriberSchema>;

export const SubscriberModel: Model<SubscriberDocument> =
  (mongoose.models.Subscriber as Model<SubscriberDocument>) ||
  mongoose.model<SubscriberDocument>("Subscriber", subscriberSchema);
