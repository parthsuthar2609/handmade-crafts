import { HandHeart, MapPin, RotateCcw, Truck } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { Product } from "@/types/product";
import { formatPrice } from "@/utils/format";

/** Specifications + handmade information, rendered as native disclosure widgets (no JS needed). */
export function ProductDetails({ product }: { product: Product }) {
  const sections = [
    {
      title: "Description",
      open: true,
      content: <p className="leading-relaxed text-graphite">{product.description}</p>,
    },
    {
      title: "Specifications",
      content: (
        <dl className="divide-y divide-line border-y border-line">
          {product.specifications.map((spec) => (
            <div key={spec.label} className="grid grid-cols-[40%_1fr] gap-4 py-3 text-sm">
              <dt className="text-graphite">{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      title: "Handmade details",
      content: (
        <div className="space-y-4 text-sm">
          <p className="flex items-center gap-2 text-graphite">
            <MapPin className="size-4" aria-hidden /> Made by <span className="text-black">{product.artisan.name}</span> in{" "}
            {product.artisan.location}
          </p>
          <ul className="space-y-2">
            {product.handmadeDetails.map((detail) => (
              <li key={detail} className="flex gap-3 text-graphite">
                <HandHeart className="mt-0.5 size-4 shrink-0 text-black" aria-hidden /> {detail}
              </li>
            ))}
          </ul>
          <p className="border-l-2 border-black pl-4 text-xs leading-relaxed text-graphite">
            Because each piece is made by hand, slight variations in size, colour and texture are natural and make your
            piece one of a kind.
          </p>
        </div>
      ),
    },
    {
      title: "Shipping & returns",
      content: (
        <ul className="space-y-3 text-sm text-graphite">
          <li className="flex gap-3">
            <Truck className="mt-0.5 size-4 shrink-0 text-black" aria-hidden />
            Free shipping on orders over {formatPrice(siteConfig.shipping.freeShippingThreshold)}. Ships in 2–4 business days.
          </li>
          <li className="flex gap-3">
            <RotateCcw className="mt-0.5 size-4 shrink-0 text-black" aria-hidden />
            Free returns within 30 days on unused items.
          </li>
        </ul>
      ),
    },
  ];

  return (
    <div className="border-t border-line">
      {sections.map((section) => (
        <details key={section.title} open={section.open} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-xs font-medium uppercase tracking-[0.16em] [&::-webkit-details-marker]:hidden">
            {section.title}
            <span aria-hidden className="relative size-3 before:absolute before:top-1/2 before:left-0 before:h-px before:w-3 before:bg-black after:absolute after:top-0 after:left-1/2 after:h-3 after:w-px after:bg-black after:transition-transform group-open:after:scale-y-0" />
          </summary>
          <div className="pb-6">{section.content}</div>
        </details>
      ))}
    </div>
  );
}
