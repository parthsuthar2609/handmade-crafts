import Image from "next/image";
import Link from "next/link";
import { Price } from "@/components/common/Price";
import { getCategoryName } from "@/data/categories";
import type { Product } from "@/types/product";
import { getDiscountPercent } from "@/utils/format";
import { QuickAddButton } from "./AddToCartButton";

interface ProductCardProps {
  product: Product;
  /** Preload the image (use for above-the-fold cards only) */
  priority?: boolean;
  sizes?: string;
}

function ProductBadge({ product }: { product: Product }) {
  const discount = getDiscountPercent(product.price, product.compareAtPrice);
  const label =
    product.stock <= 0 ? "Sold out" : discount ? `−${discount}%` : product.isNew ? "New" : product.isBestSeller ? "Best seller" : null;
  if (!label) return null;
  const inverted = product.stock <= 0 || Boolean(discount);
  return (
    <span
      className={
        inverted
          ? "absolute top-3 left-3 z-10 rounded-full bg-lavender-deep px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white"
          : "absolute top-3 left-3 z-10 rounded-full bg-white px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-lavender-deep"
      }
    >
      {label}
    </span>
  );
}

/**
 * Product tile used across listing, home rails and related products.
 * Works in both server and client trees (no server-only APIs, quick-add is its own client island).
 */
export function ProductCard({ product, priority, sizes = "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw" }: ProductCardProps) {
  const [primary, secondary] = product.images;
  const href = `/products/${product.slug}`;

  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-mist ring-1 ring-line transition-shadow duration-500 group-hover:shadow-xl group-hover:shadow-lavender/30">
        <ProductBadge product={product} />
        <Link href={href} tabIndex={-1} aria-hidden className="absolute inset-0">
          <Image
            src={primary.src}
            alt={primary.alt}
            fill
            sizes={sizes}
            preload={priority}
            className="object-cover transition-all duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.03]"
          />
          {secondary && (
            <Image
              src={secondary.src}
              alt=""
              fill
              sizes={sizes}
              className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>
        <div className="absolute inset-x-3 bottom-3 z-10 hidden translate-y-2 opacity-0 transition-all duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 md:block">
          <QuickAddButton
            product={{
              id: product.id,
              slug: product.slug,
              name: product.name,
              price: product.price,
              stock: product.stock,
              variants: product.variants,
              image: primary.src,
              imageAlt: primary.alt,
            }}
          />
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-1.5">
        <p className="text-[11px] uppercase tracking-[0.16em] text-lavender-deep">{getCategoryName(product.category)}</p>
        <h3 className="font-display text-xl leading-snug">
          <Link href={href} className="after:absolute after:inset-0 after:z-0 md:after:hidden">
            {product.name}
          </Link>
        </h3>
        <Price price={product.price} compareAtPrice={product.compareAtPrice} />
      </div>

      <div className="relative z-10 mt-3 md:hidden">
        <QuickAddButton
          product={{
            id: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            stock: product.stock,
            variants: product.variants,
            image: primary.src,
            imageAlt: primary.alt,
          }}
        />
      </div>
    </article>
  );
}
