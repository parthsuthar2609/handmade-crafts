"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/common/Button";
import { QuantitySelector } from "@/components/common/QuantitySelector";
import { useCart } from "@/context/CartContext";
import { MAX_QUANTITY_PER_LINE } from "@/lib/cart";
import type { Product } from "@/types/product";
import { cn } from "@/utils/cn";

type PurchaseProduct = Pick<Product, "id" | "slug" | "name" | "price" | "stock" | "variants" | "images">;

/** Variant selection, quantity, Add to Cart and Buy Now on the product page. */
export function ProductPurchasePanel({ product }: { product: PurchaseProduct }) {
  const router = useRouter();
  const { addItem } = useCart();
  const soldOut = product.stock <= 0;
  const maxQuantity = Math.max(1, Math.min(product.stock, MAX_QUANTITY_PER_LINE));

  const [selection, setSelection] = useState<Record<string, string>>(() =>
    Object.fromEntries((product.variants ?? []).map((group) => [group.name, group.options[0]])),
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function add(): boolean {
    if (soldOut) return false;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0].src,
      imageAlt: product.images[0].alt,
      price: product.price,
      maxQuantity: product.stock,
      quantity,
      variant: product.variants?.length ? selection : undefined,
    });
    return true;
  }

  function handleAddToCart() {
    if (!add()) return;
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  }

  function handleBuyNow() {
    if (!add()) return;
    router.push("/checkout");
  }

  return (
    <div className="space-y-8">
      {product.variants?.map((group) => (
        <fieldset key={group.name}>
          <legend className="mb-3 text-xs font-medium uppercase tracking-[0.16em]">
            {group.name}: <span className="font-normal text-graphite normal-case tracking-normal">{selection[group.name]}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {group.options.map((option) => {
              const selected = selection[group.name] === option;
              return (
                <label
                  key={option}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2.5 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lavender-deep",
                    selected ? "border-lavender-deep bg-lavender-deep text-white" : "border-line bg-white hover:border-lavender-deep hover:bg-lavender-soft",
                  )}
                >
                  <input
                    type="radio"
                    name={`variant-${group.name}`}
                    value={option}
                    checked={selected}
                    onChange={() => setSelection((current) => ({ ...current, [group.name]: option }))}
                    className="sr-only"
                  />
                  {option}
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div>
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em]">Quantity</p>
        <div className="flex flex-wrap items-center gap-4">
          <QuantitySelector value={quantity} max={maxQuantity} onChange={setQuantity} />
          <p className="text-xs text-graphite">
            {soldOut ? "Currently sold out" : product.stock <= 5 ? `Only ${product.stock} left — made in small batches` : "In stock, ready to ship"}
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Button size="lg" onClick={handleAddToCart} disabled={soldOut} aria-live="polite">
          {soldOut ? (
            "Sold out"
          ) : added ? (
            <>
              <Check className="size-4" aria-hidden /> Added to cart
            </>
          ) : (
            "Add to cart"
          )}
        </Button>
        <Button size="lg" variant="secondary" onClick={handleBuyNow} disabled={soldOut}>
          Buy now
        </Button>
      </div>
    </div>
  );
}
