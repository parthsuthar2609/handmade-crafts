"use client";

import Link from "next/link";
import { ArrowLeft, Download, ShoppingBag } from "lucide-react";
import { Button, ButtonLink } from "@/components/common/Button";
import { EmptyState } from "@/components/common/EmptyState";
import { useCart } from "@/context/CartContext";
import { downloadCartInvoice } from "@/lib/cart-invoice";
import { CartLineItem } from "./CartLineItem";
import { OrderSummary } from "./OrderSummary";

export function CartSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-12" aria-hidden>
      <div className="space-y-6 lg:col-span-8">
        {Array.from({ length: 2 }, (_, index) => (
          <div key={index} className="flex animate-pulse gap-6">
            <div className="aspect-[4/5] w-28 bg-mist" />
            <div className="flex-1 space-y-3 pt-2">
              <div className="h-5 w-1/2 bg-mist" />
              <div className="h-4 w-1/4 bg-mist" />
            </div>
          </div>
        ))}
      </div>
      <div className="h-72 animate-pulse bg-mist lg:col-span-4" />
    </div>
  );
}

export function CartView() {
  const { items, isHydrated, clearCart, subtotal, shipping, total } = useCart();

  if (!isHydrated) return <CartSkeleton />;

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        description="Looks like you haven't added anything yet. Discover pieces made by hand, just for you."
        action={<ButtonLink href="/products">Continue shopping</ButtonLink>}
      />
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <section aria-labelledby="cart-items-heading" className="lg:col-span-8">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <h2 id="cart-items-heading" className="font-sans text-xs font-medium uppercase tracking-[0.2em]">
            Items
          </h2>
          <button type="button" onClick={clearCart} className="text-xs text-graphite underline underline-offset-4 hover:text-black">
            Clear cart
          </button>
        </div>
        <ul className="divide-y divide-line border-b border-line">
          {items.map((item) => (
            <CartLineItem key={item.lineId} item={item} />
          ))}
        </ul>
        <Link href="/products" className="mt-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] hover:underline hover:underline-offset-4">
          <ArrowLeft className="size-4" aria-hidden /> Continue shopping
        </Link>
      </section>

      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <OrderSummary>
            <ButtonLink href="/checkout" size="lg" fullWidth>
              Proceed to checkout
            </ButtonLink>
            <Button variant="secondary" fullWidth className="mt-3" onClick={() => downloadCartInvoice(items, { subtotal, shipping, total })}>
              <Download className="size-3.5" aria-hidden /> Download invoice
            </Button>
            <p className="mt-4 text-center text-xs text-graphite">30-day returns</p>
          </OrderSummary>
        </div>
      </div>
    </div>
  );
}
