import { Container } from "@/components/common/Container";
import { NewsletterForm } from "@/components/common/NewsletterForm";

export function NewsletterSection() {
  return (
    <section aria-labelledby="newsletter-heading" className="bg-black py-20 text-white md:py-28">
      <Container size="narrow" className="text-center">
        <p className="mb-4 text-eyebrow font-medium uppercase text-white/60">Newsletter</p>
        <h2 id="newsletter-heading" className="text-4xl leading-[1.05] md:text-6xl">
          Letters from the studio
        </h2>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-white/70">
          New collections, maker stories and early access to limited batches. No spam — unsubscribe anytime.
        </p>
        <NewsletterForm tone="dark" className="mx-auto mt-10 max-w-md text-left" />
      </Container>
    </section>
  );
}
