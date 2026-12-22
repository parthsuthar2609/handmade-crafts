import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { ProductGridSkeleton } from "@/components/products/ProductGrid";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop All Handmade Products",
  description:
    "Browse handmade resin art, candles, sketches, paintings, bouquets, velvet pipe crafts, hampers and festive gifts. Filter by category, product type, price and more.",
  alternates: { canonical: "/products" },
  openGraph: { title: "Shop All Handmade Products", url: "/products" },
};

function CatalogFallback() {
  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-14">
      <div className="hidden space-y-4 lg:block" aria-hidden>
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="h-10 animate-pulse bg-mist" />
        ))}
      </div>
      <div>
        <div className="mb-10 h-11 animate-pulse bg-mist" aria-hidden />
        <ProductGridSkeleton count={6} columns={3} />
        <p className="sr-only" role="status">
          Loading products…
        </p>
      </div>
    </div>
  );
}

export default async function ProductsPage() {
  const products = await getAllProducts();
  return (
    <>
      <PageHeader
        eyebrow="The collection"
        title="Shop handmade"
        description="Resin art, candles, sketches, bouquets, hampers and more — every piece made by hand, many personalised just for you."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />
      <Container className="py-12 md:py-16">
        <Suspense fallback={<CatalogFallback />}>
          <ProductCatalog products={products} />
        </Suspense>
      </Container>
    </>
  );
}
