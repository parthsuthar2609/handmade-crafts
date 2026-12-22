import "server-only";
import mongoose, { Schema, type Model } from "mongoose";
import type { Product } from "@/types/product";

const imageSchema = new Schema({ src: String, alt: String }, { _id: false });
const variantSchema = new Schema({ name: String, options: [String] }, { _id: false });
const specificationSchema = new Schema({ label: String, value: String }, { _id: false });
const reviewSchema = new Schema(
  { id: String, author: String, location: String, rating: Number, title: String, body: String, date: String },
  { _id: false },
);

const productSchema = new Schema<Product>(
  {
    id: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: Number,
    category: { type: String, required: true, index: true },
    productType: { type: String, required: true },
    materials: [String],
    images: [imageSchema],
    variants: { type: [variantSchema], default: undefined },
    stock: { type: Number, required: true, min: 0 },
    isBestSeller: Boolean,
    isTrending: Boolean,
    isNew: Boolean,
    popularity: { type: Number, required: true },
    rating: { type: Number, required: true },
    reviewCount: { type: Number, required: true },
    // A product field (ISO date string), not a Mongoose timestamp.
    createdAt: { type: String, required: true },
    specifications: [specificationSchema],
    artisan: { name: String, location: String },
    handmadeDetails: [String],
    reviews: { type: [reviewSchema], default: undefined },
  },
  // `isNew` is also a Mongoose document property; we only read with lean(), so the warning is safe to silence.
  { suppressReservedKeysWarning: true },
);

export const ProductModel: Model<Product> =
  (mongoose.models.Product as Model<Product>) || mongoose.model<Product>("Product", productSchema);
