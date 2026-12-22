import "server-only";
import { siteConfig } from "@/config/site";
import { getAllProducts } from "@/lib/products";

/**
 * Payment integration boundary.
 *
 * The storefront never marks an order as paid by itself. To go live:
 * 1. Set PAYMENT_PROVIDER / PAYMENT_SECRET_KEY in `.env.local` (see `.env.example`).
 * 2. Implement `createPaymentSession` for that provider (e.g. a Stripe Checkout Session)
 *    and return the hosted payment URL the customer should be redirected to.
 * 3. Confirm payment with the provider's webhook before fulfilling the order.
 */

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

export function getPaymentConfig() {
  const provider = process.env.PAYMENT_PROVIDER?.trim();
  const secretKey = process.env.PAYMENT_SECRET_KEY?.trim();
  return { provider, isConfigured: Boolean(provider && secretKey) };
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

export class PaymentNotImplementedError extends Error {}

/**
 * Create a hosted payment session with the configured provider and return its redirect URL.
 * Intentionally unimplemented: wire up your provider's SDK here.
 */
export async function createPaymentSession(order: PricedOrder, customer: { email: string }): Promise<{ redirectUrl: string }> {
  const { provider } = getPaymentConfig();
  void order;
  void customer;
  throw new PaymentNotImplementedError(`Payment provider "${provider}" is configured but no integration has been implemented yet.`);
}
