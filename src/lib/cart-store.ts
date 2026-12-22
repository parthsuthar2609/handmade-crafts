import { CART_STORAGE_KEY, sanitizeStoredCart } from "@/lib/cart";
import type { CartItem } from "@/types/cart";

/**
 * Tiny external store for the cart, persisted to localStorage.
 * Consumed through `useSyncExternalStore`, which keeps server and client renders consistent
 * (the server always sees an empty cart) and syncs across browser tabs via the `storage` event.
 */

const EMPTY: CartItem[] = [];
let snapshot: CartItem[] | null = null;
const listeners = new Set<() => void>();

function read(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    return raw ? sanitizeStoredCart(JSON.parse(raw)) : EMPTY;
  } catch {
    return EMPTY; // private mode / corrupted JSON
  }
}

function emit() {
  listeners.forEach((listener) => listener());
}

function handleStorage(event: StorageEvent) {
  if (event.key !== CART_STORAGE_KEY && event.key !== null) return;
  snapshot = read();
  emit();
}

export const cartStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    if (listeners.size === 1) window.addEventListener("storage", handleStorage);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
    };
  },
  getSnapshot(): CartItem[] {
    if (snapshot === null) snapshot = read();
    return snapshot;
  },
  getServerSnapshot(): CartItem[] {
    return EMPTY;
  },
  update(updater: (items: CartItem[]) => CartItem[]) {
    const next = updater(cartStore.getSnapshot());
    if (next === snapshot) return;
    snapshot = next;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage full or unavailable — cart still works for this session
    }
    emit();
  },
};

const noopSubscribe = () => () => {};

/** `useSyncExternalStore` args that report false on the server / during hydration, true afterwards. */
export const hydrationFlag = {
  subscribe: noopSubscribe,
  getSnapshot: () => true,
  getServerSnapshot: () => false,
};
