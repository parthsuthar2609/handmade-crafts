"use client";

import type { ReactNode } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/utils/format";

/** Subtotal / shipping / total block shared by the cart and checkout pages. */
export function OrderSummary({ children, title = "Order summary" }: { children?: ReactNode; title?: string }) {
  const { subtotal, shipping, total, amountToFreeShipping, itemCount } = useCart();

  return (
    <section aria-labelledby="summary-heading" className="bg-mist p-6 md:p-8">
      <h2 id="summary-heading" className="font-sans text-xs font-medium uppercase tracking-[0.2em]">
        {title}
      </h2>

      {amountToFreeShipping > 0 && subtotal > 0 ? (
        <div className="mt-6">
          <p className="text-sm">
            You&apos;re <strong className="font-medium">{formatPrice(amountToFreeShipping)}</strong> away from free shipping.
          </p>
          <div className="mt-3 h-1 bg-line" aria-hidden>
            <div className="h-1 bg-black transition-all duration-500" style={{ width: `${Math.min(100, (subtotal / (subtotal + amountToFreeShipping)) * 100)}%` }} />
          </div>
        </div>
      ) : subtotal > 0 ? (
        <p className="mt-6 text-sm">Your order qualifies for free shipping.</p>
      ) : null}

      <dl className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
        <div className="flex justify-between">
          <dt className="text-graphite">
            Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})
          </dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-graphite">Shipping</dt>
          <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-graphite">Taxes</dt>
          <dd className="text-graphite">Calculated at payment</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-line pt-4">
          <dt className="font-medium">Total</dt>
          <dd className="font-display text-3xl">{formatPrice(total)}</dd>
        </div>
      </dl>
      {children && <div className="mt-6">{children}</div>}
    </section>
  );
}
