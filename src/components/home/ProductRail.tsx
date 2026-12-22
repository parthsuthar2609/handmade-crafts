import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductGrid } from "@/components/products/ProductGrid";
import type { Product } from "@/types/product";
import { cn } from "@/utils/cn";

interface ProductRailProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  products: Product[];
  link: { href: string; label: string };
  tone?: "white" | "mist";
}

/** A titled row of product cards (Trending, Best Sellers, New Arrivals, Related…). */
export function ProductRail({ id, eyebrow, title, description, products, link, tone = "white" }: ProductRailProps) {
  if (products.length === 0) return null;
  return (
    <section aria-labelledby={id} className={cn("py-20 md:py-28", tone === "mist" && "bg-mist")}>
      <Container>
        <SectionHeading id={id} eyebrow={eyebrow} title={title} description={description} link={link} />
        <ProductGrid products={products} />
      </Container>
    </section>
  );
}
