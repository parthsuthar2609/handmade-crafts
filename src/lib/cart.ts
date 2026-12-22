import { siteConfig } from "@/config/site";
import type { CartItem, VariantSelection } from "@/types/cart";

export const CART_STORAGE_KEY = "crafty-world:cart:v1";
export const MAX_QUANTITY_PER_LINE = 10;

export function buildLineId(productId: string, variant?: VariantSelection): string {
  if (!variant || Object.keys(variant).length === 0) return productId;
  const key = Object.keys(variant)
    .sort()
    .map((name) => `${name}:${variant[name]}`)
    .join("|");
  return `${productId}__${key}`;
}

/** Clamp a requested quantity to [1, min(stock, per-line limit)]. Non-numbers become 1. */
export function clampQuantity(quantity: number, maxQuantity: number): number {
  const limit = Math.max(1, Math.min(maxQuantity, MAX_QUANTITY_PER_LINE));
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(Math.max(Math.floor(quantity), 1), limit);
}

export function getCartTotals(items: CartItem[]) {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const { freeShippingThreshold, flatRate } = siteConfig.shipping;
  const shipping = subtotal === 0 || subtotal >= freeShippingThreshold ? 0 : flatRate;
  const total = subtotal + shipping;
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  return { itemCount, subtotal, shipping, total, amountToFreeShipping };
}

/** Validates data read from localStorage so corrupted/outdated entries can't break the app. */
export function sanitizeStoredCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (item): item is CartItem =>
        typeof item === "object" &&
        item !== null &&
        typeof item.lineId === "string" &&
        typeof item.productId === "string" &&
        typeof item.slug === "string" &&
        typeof item.name === "string" &&
        typeof item.image === "string" &&
        typeof item.price === "number" &&
        typeof item.quantity === "number" &&
        typeof item.maxQuantity === "number",
    )
    .map((item) => ({ ...item, imageAlt: item.imageAlt ?? item.name, quantity: clampQuantity(item.quantity, item.maxQuantity) }));
}

export function formatVariant(variant?: VariantSelection): string {
  if (!variant) return "";
  return Object.entries(variant)
    .map(([name, option]) => `${name}: ${option}`)
    .join(" · ");
}
