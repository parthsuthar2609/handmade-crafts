import "server-only";
import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

/**
 * LEARN: A Mongoose model describes one MongoDB "collection" (like a table).
 * Each Cart document belongs to one visitor, identified by `guestId` (stored in their cookie).
 *
 * We store ONLY productId, variant and quantity — never name/price/stock.
 * Those are looked up from the catalogue when the cart is read, so prices can't be tampered with.
 */
const cartItemSchema = new Schema(
  {
    productId: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    // e.g. { Size: "Large", Finish: "Matte" }. Validated against the product before saving.
    variant: { type: Schema.Types.Mixed },
  },
  { _id: false },
);

const cartSchema = new Schema(
  {
    // unique index = fast lookup by guestId, and no two carts can share an id
    guestId: { type: String, required: true, unique: true, index: true },
    items: { type: [cartItemSchema], default: [] },
  },
  { timestamps: true }, // adds createdAt / updatedAt automatically
);

export type CartDocument = InferSchemaType<typeof cartSchema>;

// LEARN: `mongoose.models.Cart ||` stops "model already compiled" errors when Next.js hot-reloads.
export const CartModel: Model<CartDocument> = (mongoose.models.Cart as Model<CartDocument>) || mongoose.model<CartDocument>("Cart", cartSchema);
