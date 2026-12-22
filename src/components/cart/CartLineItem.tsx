"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { QuantitySelector } from "@/components/common/QuantitySelector";
import { useCart } from "@/context/CartContext";
import { MAX_QUANTITY_PER_LINE, formatVariant } from "@/lib/cart";
import type { CartItem } from "@/types/cart";
import { formatPrice } from "@/utils/format";

export function CartLineItem({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCart();
  const max = Math.min(item.maxQuantity, MAX_QUANTITY_PER_LINE);
  const href = `/products/${item.slug}`;

  return (
    <li className="grid grid-cols-[88px_1fr] gap-4 py-6 sm:grid-cols-[120px_1fr] sm:gap-6">
      <Link href={href} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-mist">
        <Image src={item.image} alt={item.imageAlt} fill sizes="120px" className="object-cover" />
      </Link>
      <div className="flex min-w-0 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display text-xl leading-snug sm:text-2xl">
              <Link href={href} className="hover:underline hover:underline-offset-4">
                {item.name}
              </Link>
            </h3>
            {item.variant && <p className="mt-1 text-xs text-graphite">{formatVariant(item.variant)}</p>}
            <p className="mt-1 text-sm text-graphite">{formatPrice(item.price)} each</p>
          </div>
          <button
            type="button"
            onClick={() => removeItem(item.lineId)}
            className="-m-2 p-2 text-graphite transition-colors hover:text-black"
            aria-label={`Remove ${item.name} from cart`}
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
          <div>
            <QuantitySelector
              size="sm"
              value={item.quantity}
              max={max}
              onChange={(quantity) => updateQuantity(item.lineId, quantity)}
              label={`Quantity for ${item.name}`}
            />
            {item.quantity >= max && <p className="mt-1.5 text-[11px] text-graphite">Maximum available quantity</p>}
          </div>
          <p className="text-sm font-medium">{formatPrice(item.price * item.quantity)}</p>
        </div>
      </div>
    </li>
  );
}
