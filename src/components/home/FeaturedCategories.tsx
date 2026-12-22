import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { Category } from "@/types/product";

export function FeaturedCategories({ categories }: { categories: Category[] }) {
  return (
    <section aria-labelledby="categories-heading" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          id="categories-heading"
          eyebrow="Shop by category"
          title="Find the perfect handmade gift"
          link={{ href: "/products", label: "View all products" }}
        />
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-5">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link href={`/products?category=${category.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-mist ring-1 ring-line transition-shadow duration-500 group-hover:shadow-xl group-hover:shadow-lavender/30">
                  <Image
                    src={category.image.src}
                    alt={category.image.alt}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full bg-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="text-2xl transition-colors group-hover:text-lavender-deep">{category.name}</h3>
                </div>
                <p className="mt-1 text-sm text-graphite">{category.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
