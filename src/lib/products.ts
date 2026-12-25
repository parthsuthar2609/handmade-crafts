import { cacheLife, cacheTag } from "next/cache";
import { categories } from "@/data/categories";
import { products as seedProducts } from "@/data/products";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/db";
import { ProductModel } from "@/models/Product";
import type { Category, Product } from "@/types/product";

/**
 * Data-access layer for catalogue data.
 * Reads from MongoDB when MONGODB_URI is set and the collection has products (see
 * scripts/seed-products.mjs); otherwise uses the built-in catalogue in data/products.ts.
 * A database error is thrown, not hidden, so out-of-date prices are never served silently.
 */

export const PRODUCTS_CACHE_TAG = "products";

export async function getAllProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PRODUCTS_CACHE_TAG);

  if (!isDatabaseConfigured()) return seedProducts;

  await connectToDatabase();
  const stored = await ProductModel.find({}, { _id: 0, __v: 0 }).sort({ id: 1 }).lean();
  // lean() still returns driver types; the JSON round trip leaves plain, cacheable objects.
  return stored.length > 0 ? (JSON.parse(JSON.stringify(stored)) as Product[]) : seedProducts;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await getAllProducts();
  return products.find((product) => product.slug === slug);
}

export async function getCategories(): Promise<Category[]> {
  return categories;
}

type ProductFlag = "isBestSeller" | "isTrending" | "isNew";

export async function getProductsByFlag(flag: ProductFlag, limit = 4): Promise<Product[]> {
  const products = await getAllProducts();
  const sorted =
    flag === "isNew"
      ? [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      : [...products].sort((a, b) => b.popularity - a.popularity);
  return sorted.filter((product) => product[flag]).slice(0, limit);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const products = await getAllProducts();
  const sameCategory = products.filter((item) => item.id !== product.id && item.category === product.category);
  const others = products
    .filter((item) => item.id !== product.id && item.category !== product.category)
    .sort((a, b) => b.popularity - a.popularity);
  return [...sameCategory, ...others].slice(0, limit);
}
