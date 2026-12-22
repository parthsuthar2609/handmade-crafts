import { formatPrice, getDiscountPercent } from "@/utils/format";
import { cn } from "@/utils/cn";

interface PriceProps {
  price: number;
  compareAtPrice?: number;
  size?: "sm" | "lg";
  className?: string;
}

export function Price({ price, compareAtPrice, size = "sm", className }: PriceProps) {
  const discount = getDiscountPercent(price, compareAtPrice);
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-3 gap-y-1", className)}>
      <span className={cn("font-medium", size === "lg" ? "text-2xl" : "text-sm")}>
        {discount && <span className="sr-only">Sale price: </span>}
        {formatPrice(price)}
      </span>
      {discount && compareAtPrice && (
        <>
          <span className={cn("text-graphite/70 line-through", size === "lg" ? "text-lg" : "text-sm")}>
            <span className="sr-only">Original price: </span>
            {formatPrice(compareAtPrice)}
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.14em]">Save {discount}%</span>
        </>
      )}
    </p>
  );
}
