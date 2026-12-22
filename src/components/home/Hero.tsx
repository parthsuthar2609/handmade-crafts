import Image from "next/image";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-line bg-gradient-to-br from-lavender-soft via-white to-blush">
      <div aria-hidden className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full bg-lavender/30 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-20 bottom-0 size-96 rounded-full bg-blush blur-3xl" />
      <Container className="relative grid items-center gap-10 py-12 md:py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-6">Handmade · Personalised · Made with love</p>
          <h1 id="hero-heading" className="text-[3.25rem] leading-[0.95] sm:text-7xl xl:text-[5.5rem]">
            Gifts made by hand, <em className="font-normal italic text-lavender-deep">just for you.</em>
          </h1>
          <p className="mt-8 max-w-md text-base leading-relaxed text-graphite md:text-lg">
            Resin keepsakes, hand-poured candles, pencil sketches, bouquets and festive hampers — personalised with your
            photos, names and memories.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/products" size="lg">
              Shop now
            </ButtonLink>
            <ButtonLink href="/products?category=customised" size="lg" variant="secondary">
              Create a custom gift
            </ButtonLink>
          </div>
          <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-8">
            {[
              ["10", "Categories"],
              ["100%", "Handmade"],
              ["5k+", "Happy gifts"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-3xl text-plum">{value}</dd>
                <dd className="mt-1 text-[11px] uppercase tracking-[0.16em] text-graphite">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative lg:col-span-7">
          <div className="relative aspect-[6/7] overflow-hidden rounded-[2rem] bg-mist shadow-2xl shadow-lavender/40 ring-1 ring-line sm:aspect-[5/4] lg:aspect-[6/7]">
            <Image
              src="/images/site/hero.svg"
              alt="Handmade bouquet, rose candle, resin photo frame, keychain and rakhi"
              fill
              preload
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-plum shadow-md backdrop-blur">
            ✿ New — Velvet Pipe Collection
          </p>
        </div>
      </Container>
    </section>
  );
}
