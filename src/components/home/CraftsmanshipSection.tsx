import Image from "next/image";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { craftsmanshipSteps } from "@/data/content";

export function CraftsmanshipSection() {
  return (
    <section aria-labelledby="craft-heading" className="bg-gradient-to-br from-plum to-black text-white">
      <Container className="grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[6/5] overflow-hidden rounded-3xl">
          <Image src="/images/site/craft.svg" alt="Resin serving tray, glitter pen, flower earrings and bookmark" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <p className="mb-4 text-eyebrow font-medium uppercase text-white/60">The craft</p>
          <h2 id="craft-heading" className="text-4xl leading-[1.05] md:text-6xl">
            Every gift is poured, twisted and painted by hand.
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-white/70">
            From resin keepsakes and hand-poured candles to pencil sketches and velvet bouquets, everything at Crafty World is
            made in our studio — no factories, no shortcuts, just a lot of love and patience.
          </p>
          <ol className="mt-12 space-y-8 border-t border-white/15 pt-10">
            {craftsmanshipSteps.map((item) => (
              <li key={item.step} className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="font-display text-2xl text-white/50">{item.step}</span>
                <div>
                  <h3 className="font-sans text-sm font-medium uppercase tracking-[0.16em]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <ButtonLink href="/about-us" variant="inverse" className="mt-12">
            Our story
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
