import { Quote } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StarRating } from "@/components/common/StarRating";
import { testimonials } from "@/data/content";

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading" className="border-t border-line bg-mist py-20 md:py-28">
      <Container>
        <SectionHeading id="testimonials-heading" eyebrow="Kind words" title="Loved by our customers" align="center" />
        <ul className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <li key={item.author}>
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-white p-8 transition-shadow duration-300 hover:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)] md:p-10">
                <Quote className="size-6 text-lavender-deep" strokeWidth={1.25} aria-hidden />
                <StarRating rating={5} className="mt-6" />
                <blockquote className="mt-4 flex-1 font-display text-xl leading-snug md:text-2xl">“{item.quote}”</blockquote>
                <figcaption className="mt-8 border-t border-line pt-6">
                  <p className="text-sm font-medium">{item.author}</p>
                  <p className="text-xs text-graphite">{item.detail}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
