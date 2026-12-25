import "server-only";
import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const lineSchema = new Schema(
  {
    productId: { type: String, required: true },
    name: { type: String, required: true },
    unitPrice: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
    variant: { type: Schema.Types.Mixed },
  },
  { _id: false },
);

const orderSchema = new Schema(
  {
    status: { type: String, enum: ["pending", "shipped", "cancelled"], default: "pending", index: true },
    customer: { type: Map, of: String, required: true },
    lines: { type: [lineSchema], required: true },
    subtotal: { type: Number, required: true },
    shipping: { type: Number, required: true },
    total: { type: Number, required: true },
    currency: { type: String, required: true },
  },
  { timestamps: true },
);

// Indexes keep the dashboard's lookups fast as orders grow.
orderSchema.index({ createdAt: -1 });
orderSchema.index({ "customer.email": 1 });
orderSchema.index({ "lines.productId": 1 });

export type OrderDocument = InferSchemaType<typeof orderSchema>;

export const OrderModel: Model<OrderDocument> =
  (mongoose.models.Order as Model<OrderDocument>) || mongoose.model<OrderDocument>("Order", orderSchema);
