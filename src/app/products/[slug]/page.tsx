import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { Price } from "@/components/common/Price";
import { StarRating } from "@/components/common/StarRating";
import { ProductRail } from "@/components/home/ProductRail";
import { ProductDetails } from "@/components/products/ProductDetails";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductPurchasePanel } from "@/components/products/ProductPurchasePanel";
import { ProductReviews } from "@/components/products/ProductReviews";
import { siteConfig } from "@/config/site";
import { getCategoryName } from "@/data/categories";
import { getAllProducts, getProductBySlug, getRelatedProducts } from "@/lib/products";
import type { Product } from "@/types/product";
import { absoluteUrl } from "@/utils/format";

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found", robots: { index: false } };

  const url = `/products/${product.slug}`;
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: product.name,
      description: product.shortDescription,
      url,
      images: product.images.slice(0, 1).map((image) => ({ url: image.src, alt: image.alt })),
    },
    other: {
      "product:price:amount": product.price.toString(),
      "product:price:currency": siteConfig.currency,
      "product:availability": product.stock > 0 ? "in stock" : "out of stock",
    },
  };
}

function ProductJsonLd({ product }: { product: Product }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    image: product.images.map((image) => absoluteUrl(image.src)),
    category: getCategoryName(product.category),
    material: product.materials.join(", "),
    brand: { "@type": "Brand", name: siteConfig.name },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/products/${product.slug}`),
      priceCurrency: siteConfig.currency,
      price: product.price,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped is safe to inline
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product);
  const categoryName = getCategoryName(product.category);

  return (
    <>
      <ProductJsonLd product={product} />
      <Container className="pt-8 pb-20 md:pt-10">
        <Breadcrumbs
          className="mb-8"
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: categoryName, href: `/products?category=${product.category}` },
            { label: product.name },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow mb-3">{categoryName} · Handmade</p>
              <h1 className="text-4xl leading-[1.05] md:text-5xl">{product.name}</h1>
              <a href="#reviews-heading" className="mt-4 inline-flex items-center gap-2 text-xs text-graphite hover:text-black">
                <StarRating rating={product.rating} />
                {product.rating.toFixed(1)} · {product.reviewCount} reviews
              </a>
              <Price price={product.price} compareAtPrice={product.compareAtPrice} size="lg" className="mt-6" />
              <p className="mt-6 leading-relaxed text-graphite">{product.shortDescription}</p>

              <div className="mt-8 border-t border-line pt-8">
                <ProductPurchasePanel
                  product={{
                    id: product.id,
                    slug: product.slug,
                    name: product.name,
                    price: product.price,
                    stock: product.stock,
                    variants: product.variants,
                    images: product.images,
                  }}
                />
              </div>

              <div className="mt-10">
                <ProductDetails product={product} />
              </div>
            </div>
          </div>
        </div>
      </Container>

      <ProductReviews product={product} />

      <ProductRail
        id="related-heading"
        eyebrow="You may also like"
        title="Related products"
        products={related}
        link={{ href: `/products?category=${product.category}`, label: `More ${categoryName.toLowerCase()}` }}
        tone="mist"
      />
    </>
  );
}
