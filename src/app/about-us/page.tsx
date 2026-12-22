import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { siteConfig } from "@/config/site";
import { brandValues, craftsmanshipSteps } from "@/data/content";

export const metadata: Metadata = {
  title: "About Us",
  description: `The story behind ${siteConfig.name}: a small handmade studio crafting resin art, candles, sketches, bouquets and personalised gifts.`,
  alternates: { canonical: "/about-us" },
  openGraph: { title: `About ${siteConfig.name}`, url: "/about-us" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Handmade gifts, made with love."
        description={`${siteConfig.name} is a small, independent studio creating handmade, personalised gifts for every occasion.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Our story */}
      <section aria-labelledby="story-heading" className="py-20 md:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[6/5] overflow-hidden rounded-3xl bg-mist">
            <Image src="/images/site/about-story.svg" alt="Resin wall clock and teddy candle from the studio" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <p className="eyebrow mb-4">Our story</p>
            <h2 id="story-heading" className="text-4xl leading-[1.05] md:text-5xl">
              It started with a single keychain.
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed text-graphite">
              <p>
                A resin keychain made for a friend&apos;s birthday turned into a few orders from family, then friends of friends.
                Before long, our kitchen table had become a little studio full of resin, wax, velvet pipes and flowers.
              </p>
              <p>
                Today Crafty World makes everything from varmala preservation and pencil portraits to Rakhi hampers and
                Diwali diyas. Every piece is still made by hand, in small batches, and many are personalised just for you.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission & vision */}
      <section aria-label="Mission and vision" className="border-y border-line bg-mist">
        <Container className="grid gap-px md:grid-cols-2">
          {[
            {
              label: "Our mission",
              title: "Make every gift personal.",
              body: "We turn your photos, names and memories into handmade keepsakes that feel truly one of a kind.",
            },
            {
              label: "Our vision",
              title: "A memory in every piece.",
              body: "We want every resin block, candle and bouquet we make to carry a story worth keeping for a lifetime.",
            },
          ].map((item) => (
            <div key={item.label} className="py-16 md:px-10 md:py-24 first:md:border-r first:md:border-line">
              <p className="eyebrow mb-4">{item.label}</p>
              <h2 className="text-3xl leading-tight md:text-4xl">{item.title}</h2>
              <p className="mt-4 max-w-md leading-relaxed text-graphite">{item.body}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Craftsmanship */}
      <section aria-labelledby="craft-heading" className="py-20 md:py-28">
        <Container>
          <SectionHeading
            id="craft-heading"
            eyebrow="Handmade craftsmanship"
            title="How every piece comes to life"
            description="No two pieces are exactly alike. Tiny variations in colour, flakes and petals are the signature of the hand that made them — not flaws."
          />
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="relative aspect-[6/5] overflow-hidden rounded-3xl bg-mist lg:col-span-7">
              <Image src="/images/site/about-craft.svg" alt="Rakhi gift hamper and velvet pipe flowers" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
            </div>
            <ol className="space-y-10 lg:col-span-5 lg:self-center">
              {craftsmanshipSteps.map((item) => (
                <li key={item.step} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line pb-10 last:border-0">
                  <span className="font-display text-3xl text-graphite/50">{item.step}</span>
                  <div>
                    <h3 className="font-sans text-sm font-medium uppercase tracking-[0.16em]">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-graphite">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="bg-gradient-to-br from-plum to-black py-20 text-white md:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <p className="mb-4 text-eyebrow font-medium uppercase text-white/60">Our values</p>
            <h2 id="values-heading" className="text-4xl leading-[1.05] md:text-5xl">
              What we stand for
            </h2>
            <div className="relative mt-10 aspect-[6/5] overflow-hidden rounded-3xl bg-white">
              <Image src="/images/site/about-values.svg" alt="Wedding varmala preserved in resin" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
          <ul className="grid gap-px self-center bg-white/15 sm:grid-cols-2 lg:col-span-7">
            {brandValues.map((value) => (
              <li key={value.title} className="bg-plum p-8">
                <h3 className="font-display text-2xl">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{value.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 text-center md:py-28">
        <Container size="narrow">
          <h2 className="text-4xl leading-[1.05] md:text-6xl">Find something made for you.</h2>
          <p className="mx-auto mt-5 max-w-md leading-relaxed text-graphite">
            Explore resin art, candles, sketches, bouquets, hampers and festive gifts — or create something custom.
          </p>
          <ButtonLink href="/products" size="lg" className="mt-10">
            Explore products
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
