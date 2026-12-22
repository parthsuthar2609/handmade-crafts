import { cartStore } from "@/lib/cart-store";
import { sanitizeStoredCart } from "@/lib/cart";
import type { CartItem } from "@/types/cart";

/**
 * LEARN: Keeping the browser cart and the MongoDB cart in sync.
 *
 * localStorage stays the instant, local copy (the UI never waits for the network).
 * This file adds the permanent copy on the server:
 *   1. On startup: ask the server for the saved cart.
 *      If this browser's cart is empty (e.g. storage was cleared) -> restore from the server.
 *   2. After that: every cart change is sent to the server (debounced).
 *
 * IMPORTANT: we must NOT save before step 1 finishes, otherwise an empty local cart
 * would overwrite the good cart stored on the server.
 *
 * If the database isn't configured or is down, requests fail silently and the cart keeps
 * working locally, as it did before.
 */

const SAVE_DELAY_MS = 600;

async function fetchServerCart(): Promise<CartItem[] | null> {
  try {
    const response = await fetch("/api/cart", { cache: "no-store" });
    if (!response.ok) return null;
    const data = (await response.json()) as { items?: unknown };
    return sanitizeStoredCart(data.items);
  } catch {
    return null;
  }
}

async function saveServerCart(items: CartItem[]): Promise<void> {
  try {
    // Only send what the server needs; it looks up names and prices itself.
    const lines = items.map(({ productId, quantity, variant }) => ({ productId, quantity, variant }));
    await fetch("/api/cart", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: lines }),
    });
  } catch {
    // Offline / server down: the local cart still works; it will sync on the next change.
  }
}

/** Starts syncing. Returns a cleanup function. Call once from a client component's useEffect. */
export function startCartSync(): () => void {
  let cancelled = false;
  let ready = false; // true once the initial server load has finished
  let timer: number | undefined;

  const unsubscribe = cartStore.subscribe(() => {
    if (!ready) return; // never save before the initial load (see note above)
    window.clearTimeout(timer);
    timer = window.setTimeout(() => void saveServerCart(cartStore.getSnapshot()), SAVE_DELAY_MS);
  });

  void (async () => {
    const serverItems = await fetchServerCart();
    if (cancelled) return;
    if (serverItems === null) return; // server unavailable: stay local-only, don't sync
    ready = true;
    const local = cartStore.getSnapshot();
    if (local.length === 0 && serverItems.length > 0) {
      cartStore.update(() => serverItems); // restore the permanent cart
    } else if (local.length > 0) {
      void saveServerCart(local); // this browser's cart is newer/non-empty: make the server match it
    }
  })();

  return () => {
    cancelled = true;
    window.clearTimeout(timer);
    unsubscribe();
  };
}
