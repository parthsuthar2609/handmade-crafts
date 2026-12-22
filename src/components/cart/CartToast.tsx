"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { Check, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { buttonClasses } from "@/components/common/Button";

const AUTO_DISMISS_MS = 4500;

/** "Added to cart" confirmation shown after any add-to-cart action. */
export function CartToast() {
  const { notice, dismissNotice } = useCart();

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(dismissNotice, AUTO_DISMISS_MS);
    return () => window.clearTimeout(timer);
  }, [notice, dismissNotice]);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-4 top-20 z-[60] flex justify-end sm:inset-x-auto sm:right-6">
      {notice && (
        <div
          key={notice.id}
          role="status"
          className="pointer-events-auto w-full max-w-sm animate-fade-up border border-black bg-white p-4 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.25)]"
        >
          <div className="flex items-start gap-4">
            <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-mist">
              <Image src={notice.image} alt={notice.imageAlt} fill sizes="64px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em]">
                <Check className="size-3.5" aria-hidden /> Added to cart
              </p>
              <p className="mt-1 truncate font-display text-lg">{notice.name}</p>
              <p className="text-xs text-graphite">Qty {notice.quantity}</p>
            </div>
            <button type="button" onClick={dismissNotice} className="-m-1 p-1 text-graphite hover:text-black" aria-label="Dismiss notification">
              <X className="size-4" aria-hidden />
            </button>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link href="/cart" onClick={dismissNotice} className={buttonClasses({ variant: "secondary", size: "sm" })}>
              View cart
            </Link>
            <Link href="/checkout" onClick={dismissNotice} className={buttonClasses({ size: "sm" })}>
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
