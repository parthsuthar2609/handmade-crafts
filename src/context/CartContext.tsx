"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { buildLineId, clampQuantity, getCartTotals } from "@/lib/cart";
import { startCartSync } from "@/lib/cart-sync";
import { cartStore, hydrationFlag } from "@/lib/cart-store";
import type { AddToCartInput, CartItem } from "@/types/cart";

/* ---------- Pure cart operations ---------- */

function addLine(items: CartItem[], input: AddToCartInput): CartItem[] {
  if (input.maxQuantity <= 0) return items;
  const lineId = buildLineId(input.productId, input.variant);
  const quantity = input.quantity ?? 1;
  const existing = items.find((item) => item.lineId === lineId);
  if (existing) {
    return items.map((item) =>
      item.lineId === lineId ? { ...item, quantity: clampQuantity(item.quantity + quantity, item.maxQuantity) } : item,
    );
  }
  return [
    ...items,
    {
      lineId,
      productId: input.productId,
      slug: input.slug,
      name: input.name,
      image: input.image,
      imageAlt: input.imageAlt,
      price: input.price,
      maxQuantity: input.maxQuantity,
      variant: input.variant,
      quantity: clampQuantity(quantity, input.maxQuantity),
    },
  ];
}

/* ---------- Context ---------- */

export interface CartNotice {
  id: number;
  name: string;
  image: string;
  imageAlt: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  /** False on the server and during hydration, before the persisted cart is readable */
  isHydrated: boolean;
  itemCount: number;
  subtotal: number;
  shipping: number;
  total: number;
  amountToFreeShipping: number;
  addItem: (input: AddToCartInput) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeItem: (lineId: string) => void;
  clearCart: () => void;
  notice: CartNotice | null;
  dismissNotice: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot);
  const isHydrated = useSyncExternalStore(hydrationFlag.subscribe, hydrationFlag.getSnapshot, hydrationFlag.getServerSnapshot);
  const [notice, setNotice] = useState<CartNotice | null>(null);

  // Permanent copy of the cart in MongoDB (see lib/cart-sync.ts). Silently skipped if the DB isn't set up.
  useEffect(() => startCartSync(), []);

  const addItem = useCallback((input: AddToCartInput) => {
    if (input.maxQuantity <= 0) return;
    cartStore.update((current) => addLine(current, input));
    setNotice({
      id: Date.now(),
      name: input.name,
      image: input.image,
      imageAlt: input.imageAlt,
      quantity: input.quantity ?? 1,
    });
  }, []);

  const updateQuantity = useCallback((lineId: string, quantity: number) => {
    cartStore.update((current) =>
      current.map((item) => (item.lineId === lineId ? { ...item, quantity: clampQuantity(quantity, item.maxQuantity) } : item)),
    );
  }, []);

  const removeItem = useCallback((lineId: string) => {
    cartStore.update((current) => current.filter((item) => item.lineId !== lineId));
  }, []);

  const clearCart = useCallback(() => cartStore.update(() => []), []);
  const dismissNotice = useCallback(() => setNotice(null), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isHydrated,
      ...getCartTotals(items),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      notice,
      dismissNotice,
    }),
    [items, isHydrated, addItem, updateQuantity, removeItem, clearCart, notice, dismissNotice],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
