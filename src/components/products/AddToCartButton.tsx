"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types/product";
import { cn } from "@/utils/cn";

export type CartProductSnapshot = Pick<Product, "id" | "slug" | "name" | "price" | "stock" | "variants"> & {
  image: string;
  imageAlt: string;
};

const buttonStyle =
  "flex h-11 w-full items-center justify-center gap-2 rounded-full border border-black bg-white text-[11px] font-medium uppercase tracking-[0.16em] text-black transition-colors duration-300 hover:border-lavender-deep hover:bg-lavender-deep hover:text-white";

/** Quick "add to cart" used on product cards. Uses the first option of each variant group. */
export function QuickAddButton({ product, className }: { product: CartProductSnapshot; className?: string }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const soldOut = product.stock <= 0;

  function handleClick() {
    const variant = product.variants?.length
      ? Object.fromEntries(product.variants.map((group) => [group.name, group.options[0]]))
      : undefined;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      imageAlt: product.imageAlt,
      price: product.price,
      maxQuantity: product.stock,
      variant,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={soldOut}
      aria-label={soldOut ? `${product.name} is sold out` : `Add ${product.name} to cart`}
      className={cn(
        buttonStyle,
        "disabled:cursor-not-allowed disabled:border-line disabled:text-graphite/60 disabled:hover:bg-white",
        className,
      )}
    >
      {soldOut ? (
        "Sold out"
      ) : added ? (
        <>
          <Check className="size-3.5" aria-hidden /> Added
        </>
      ) : (
        <>
          <Plus className="size-3.5" aria-hidden /> Add to cart
        </>
      )}
    </button>
  );
}
