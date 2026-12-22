import { CraftsmanshipSection } from "@/components/home/CraftsmanshipSection";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { Hero } from "@/components/home/Hero";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { ProductRail } from "@/components/home/ProductRail";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { getCategories, getProductsByFlag } from "@/lib/products";

export default async function HomePage() {
  const [categories, trending, bestSellers, newArrivals] = await Promise.all([
    getCategories(),
    getProductsByFlag("isTrending"),
    getProductsByFlag("isBestSeller"),
    getProductsByFlag("isNew"),
  ]);

  return (
    <>
      <Hero />
      <FeaturedCategories categories={categories} />
      <ProductRail
        id="trending-heading"
        eyebrow="Trending now"
        title="What everyone is loving"
        products={trending}
        link={{ href: "/products?sort=popularity", label: "Shop trending" }}
        tone="mist"
      />
      <ProductRail
        id="bestsellers-heading"
        eyebrow="Best sellers"
        title="Our most-loved pieces"
        description="The handmade pieces our customers come back for again and again."
        products={bestSellers}
        link={{ href: "/products?collection=best-sellers", label: "Shop best sellers" }}
      />
      <CraftsmanshipSection />
      <ProductRail
        id="new-heading"
        eyebrow="Just landed"
        title="New arrivals"
        products={newArrivals}
        link={{ href: "/products?collection=new-arrivals&sort=newest", label: "Shop new arrivals" }}
      />
      <WhyChooseUs />
      <Testimonials />
      <NewsletterSection />
    </>
  );
}
