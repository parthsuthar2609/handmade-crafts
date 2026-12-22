"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function CartButton() {
  const { itemCount, isHydrated } = useCart();
  const count = isHydrated ? itemCount : 0;
  return (
    <Link
      href="/cart"
      className="relative -mr-2 inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-lavender-soft"
      aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
    >
      <ShoppingBag className="size-6" strokeWidth={1.5} aria-hidden />
      {count > 0 && (
        <span
          key={count}
          className="absolute top-0.5 right-0 flex min-w-[18px] animate-fade-in items-center justify-center rounded-full bg-lavender-deep px-1 text-[10px] leading-[18px] font-medium text-white"
          aria-hidden
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
