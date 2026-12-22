import { Star } from "lucide-react";
import { cn } from "@/utils/cn";

export function StarRating({ rating, className, size = "sm" }: { rating: number; className?: string; size?: "sm" | "md" }) {
  const rounded = Math.round(rating);
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          aria-hidden
          className={cn(size === "md" ? "size-4" : "size-3.5", index < rounded ? "fill-black stroke-black" : "fill-none stroke-graphite/40")}
        />
      ))}
    </span>
  );
}
