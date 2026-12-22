import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { buildLineId, clampQuantity } from "@/lib/cart";
import { DatabaseNotConfiguredError, connectToDatabase } from "@/lib/db";
import { getAllProducts } from "@/lib/products";
import { CartModel } from "@/models/Cart";
import type { CartItem, VariantSelection } from "@/types/cart";
import type { Product } from "@/types/product";

/**
 * LEARN: Persistent guest cart (no login).
 *
 *  - The first time a visitor saves a cart we create a random `guestId` and put it in an
 *    httpOnly cookie. JavaScript in the browser can't read it, only our server can.
 *  - The cart is saved in MongoDB under that guestId.
 *  - Next visit (even days later, after clearing localStorage) the browser sends the cookie
 *    back automatically, and we find the same cart.
 *
 *  GET /api/cart  -> returns the saved cart
 *  PUT /api/cart  -> replaces the saved cart with the one sent in the body
 */

const COOKIE_NAME = "cart_id";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year, in seconds
const MAX_LINES = 50; // stops someone sending a giant cart

interface StoredLine {
  productId: string;
  quantity: number;
  variant?: VariantSelection;
}

/** Only accept a variant that really exists on the product, e.g. { Size: "Large" }. */
function validVariant(product: Product, variant: unknown): VariantSelection | undefined | null {
  const groups = product.variants ?? [];
  if (groups.length === 0) return undefined;
  if (typeof variant !== "object" || variant === null) return null;
  const selection: VariantSelection = {};
  for (const group of groups) {
    const chosen = (variant as Record<string, unknown>)[group.name];
    if (typeof chosen !== "string" || !group.options.includes(chosen)) return null;
    selection[group.name] = chosen;
  }
  return selection;
}

/** Clean untrusted input: keep only lines for real, in-stock products with valid variants and quantities. */
function sanitizeLines(input: unknown, catalogue: Product[]): StoredLine[] {
  if (!Array.isArray(input)) return [];
  const merged = new Map<string, StoredLine>();
  for (const raw of input.slice(0, MAX_LINES)) {
    if (typeof raw !== "object" || raw === null) continue;
    const product = catalogue.find((item) => item.id === (raw as { productId?: unknown }).productId);
    if (!product || product.stock <= 0) continue;
    const variant = validVariant(product, (raw as { variant?: unknown }).variant);
    if (variant === null) continue;
    const quantity = clampQuantity(Number((raw as { quantity?: unknown }).quantity), product.stock);
    const key = buildLineId(product.id, variant);
    const existing = merged.get(key);
    merged.set(key, {
      productId: product.id,
      variant,
      quantity: existing ? clampQuantity(existing.quantity + quantity, product.stock) : quantity,
    });
  }
  return [...merged.values()];
}

/** Turn stored lines into full cart items using CURRENT catalogue data (name, price, image, stock). */
function toCartItems(lines: StoredLine[], catalogue: Product[]): CartItem[] {
  const items: CartItem[] = [];
  for (const line of lines) {
    const product = catalogue.find((item) => item.id === line.productId);
    if (!product || product.stock <= 0) continue;
    items.push({
      lineId: buildLineId(product.id, line.variant),
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0].src,
      imageAlt: product.images[0].alt,
      price: product.price,
      maxQuantity: product.stock,
      quantity: clampQuantity(line.quantity, product.stock),
      variant: line.variant,
    });
  }
  return items;
}

function errorResponse(error: unknown) {
  if (error instanceof DatabaseNotConfiguredError) {
    return NextResponse.json({ ok: false, message: "Cart storage isn't configured." }, { status: 503 });
  }
  console.error("Cart API error:", error);
  return NextResponse.json({ ok: false, message: "Cart storage is unavailable." }, { status: 502 });
}

export async function GET() {
  try {
    const guestId = (await cookies()).get(COOKIE_NAME)?.value;
    if (!guestId) return NextResponse.json({ ok: true, items: [] }); // new visitor, nothing saved yet

    await connectToDatabase();
    const cart = await CartModel.findOne({ guestId }).lean();
    const catalogue = await getAllProducts();
    return NextResponse.json({ ok: true, items: toCartItems((cart?.items ?? []) as StoredLine[], catalogue) });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as { items?: unknown };
    const catalogue = await getAllProducts();
    const lines = sanitizeLines(body.items, catalogue);

    const cookieStore = await cookies();
    let guestId = cookieStore.get(COOKIE_NAME)?.value;
    const isNewVisitor = !guestId;
    guestId ??= randomUUID(); // unguessable id

    await connectToDatabase();
    // upsert = update the cart if it exists, otherwise create it
    await CartModel.findOneAndUpdate({ guestId }, { guestId, items: lines }, { upsert: true });

    const response = NextResponse.json({ ok: true, items: toCartItems(lines, catalogue) });
    if (isNewVisitor) {
      response.cookies.set(COOKIE_NAME, guestId, {
        httpOnly: true, // not readable from browser JavaScript
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: COOKIE_MAX_AGE,
        path: "/",
      });
    }
    return response;
  } catch (error) {
    return errorResponse(error);
  }
}
