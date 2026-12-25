import "server-only";
import { siteConfig } from "@/config/site";
import { getAllProducts } from "@/lib/products";

export interface CheckoutLineInput {
  productId: string;
  quantity: number;
  variant?: Record<string, string>;
}

export interface PricedLine {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  variant?: Record<string, string>;
}

export interface PricedOrder {
  lines: PricedLine[];
  subtotal: number;
  shipping: number;
  total: number;
  currency: string;
}

/** Re-prices the order on the server from the catalogue — client-sent prices are never trusted. */
export async function priceOrder(lines: CheckoutLineInput[]): Promise<{ order?: PricedOrder; error?: string }> {
  if (!Array.isArray(lines) || lines.length === 0) return { error: "Your cart is empty." };
  const catalogue = await getAllProducts();
  const priced: PricedLine[] = [];

  for (const line of lines) {
    const product = catalogue.find((item) => item.id === line?.productId);
    const quantity = Number(line?.quantity);
    if (!product) return { error: "One of the items in your cart is no longer available." };
    if (!Number.isInteger(quantity) || quantity < 1) return { error: `Invalid quantity for ${product.name}.` };
    if (product.stock < quantity) return { error: `Only ${product.stock} of ${product.name} available.` };
    // Keep only options that really exist on the product; this is stored with the order.
    const variant: Record<string, string> = {};
    for (const group of product.variants ?? []) {
      const chosen = line.variant?.[group.name];
      if (typeof chosen !== "string" || !group.options.includes(chosen)) {
        return { error: `Please choose a ${group.name.toLowerCase()} for ${product.name}.` };
      }
      variant[group.name] = chosen;
    }
    priced.push({ productId: product.id, name: product.name, unitPrice: product.price, quantity, variant });
  }

  const subtotal = priced.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  const { freeShippingThreshold, flatRate } = siteConfig.shipping;
  const shipping = subtotal >= freeShippingThreshold ? 0 : flatRate;
  return { order: { lines: priced, subtotal, shipping, total: subtotal + shipping, currency: siteConfig.currency } };
}
