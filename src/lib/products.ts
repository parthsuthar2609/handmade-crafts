import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { Category, Product } from "@/types/product";

/**
 * Data-access layer for catalogue data.
 * Functions are async so the mock data can be swapped for an API, CMS or database
 * without changing any page or component that calls them.
 */

export async function getAllProducts(): Promise<Product[]> {
  return products;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return products.find((product) => product.slug === slug);
}

export async function getCategories(): Promise<Category[]> {
  return categories;
}

type ProductFlag = "isBestSeller" | "isTrending" | "isNew";

export async function getProductsByFlag(flag: ProductFlag, limit = 4): Promise<Product[]> {
  const sorted =
    flag === "isNew"
      ? [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      : [...products].sort((a, b) => b.popularity - a.popularity);
  return sorted.filter((product) => product[flag]).slice(0, limit);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const sameCategory = products.filter((item) => item.id !== product.id && item.category === product.category);
  const others = products
    .filter((item) => item.id !== product.id && item.category !== product.category)
    .sort((a, b) => b.popularity - a.popularity);
  return [...sameCategory, ...others].slice(0, limit);
}
