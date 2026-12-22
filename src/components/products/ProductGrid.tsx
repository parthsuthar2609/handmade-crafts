import type { Product } from "@/types/product";
import { cn } from "@/utils/cn";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  columns?: 3 | 4;
  /** Number of leading cards whose images should be preloaded */
  priorityCount?: number;
  className?: string;
}

export function ProductGrid({ products, columns = 4, priorityCount = 0, className }: ProductGridProps) {
  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6",
        columns === 4 ? "md:grid-cols-3 xl:grid-cols-4" : "md:grid-cols-2 xl:grid-cols-3",
        className,
      )}
    >
      {products.map((product, index) => (
        <li key={product.id} className="flex">
          <div className="w-full">
            <ProductCard
              product={product}
              priority={index < priorityCount}
              sizes={columns === 4 ? "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw" : "(min-width: 1280px) 30vw, 50vw"}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ProductGridSkeleton({ count = 8, columns = 4 }: { count?: number; columns?: 3 | 4 }) {
  return (
    <ul
      aria-hidden
      className={cn(
        "grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6",
        columns === 4 ? "md:grid-cols-3 xl:grid-cols-4" : "md:grid-cols-2 xl:grid-cols-3",
      )}
    >
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="animate-pulse">
          <div className="aspect-[4/5] bg-mist" />
          <div className="mt-4 h-3 w-1/3 bg-mist" />
          <div className="mt-3 h-5 w-3/4 bg-mist" />
          <div className="mt-3 h-4 w-1/4 bg-mist" />
        </li>
      ))}
    </ul>
  );
}
