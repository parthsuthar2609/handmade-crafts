import { Gift, HandHeart, RotateCcw, Truck } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/utils/format";

const reasons = [
  {
    icon: HandHeart,
    title: "Genuinely handmade",
    body: "Every piece is made by hand in our studio, in small batches, with real attention to detail.",
  },
  {
    icon: Gift,
    title: "Personalised for you",
    body: "Add your photo, names or message to make every gift one of a kind.",
  },
  {
    icon: Truck,
    title: "Free shipping",
    body: `Complimentary delivery on all orders over ${formatPrice(siteConfig.shipping.freeShippingThreshold)}.`,
  },
  {
    icon: RotateCcw,
    title: "30-day returns",
    body: "Not quite right? Return unused items within 30 days for a full refund.",
  },
];

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="py-20 md:py-28">
      <Container>
        <SectionHeading id="why-heading" eyebrow="Why choose us" title="Made with love, made for you" align="center" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, body }) => (
            <li key={title} className="group rounded-2xl border border-line bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-lavender-soft hover:shadow-xl hover:shadow-lavender/20 md:p-10">
              <Icon className="size-7 text-lavender-deep transition-transform duration-300 group-hover:-translate-y-1" strokeWidth={1.25} aria-hidden />
              <h3 className="mt-8 font-sans text-sm font-medium uppercase tracking-[0.16em]">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-graphite">{body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
