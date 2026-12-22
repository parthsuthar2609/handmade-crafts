import { MessageSquare } from "lucide-react";
import { Container } from "@/components/common/Container";
import { StarRating } from "@/components/common/StarRating";
import type { Product } from "@/types/product";
import { formatDate } from "@/utils/format";

export function ProductReviews({ product }: { product: Product }) {
  const reviews = product.reviews ?? [];
  return (
    <section aria-labelledby="reviews-heading" className="border-t border-line py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-4">Customer reviews</p>
          <h2 id="reviews-heading" className="text-4xl md:text-5xl">
            What customers say
          </h2>
          <div className="mt-8 flex items-end gap-4">
            <p className="font-display text-6xl leading-none">{product.rating.toFixed(1)}</p>
            <div className="pb-1">
              <StarRating rating={product.rating} size="md" />
              <p className="mt-1 text-xs text-graphite">Based on {product.reviewCount} reviews</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          {reviews.length === 0 ? (
            <div className="flex items-center gap-4 border border-dashed border-line p-8 text-sm text-graphite">
              <MessageSquare className="size-5 shrink-0 text-black" strokeWidth={1.5} aria-hidden />
              Written reviews for this piece will appear here soon.
            </div>
          ) : (
            <ul className="divide-y divide-line border-y border-line">
              {reviews.map((review) => (
                <li key={review.id} className="py-8">
                  <article>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <StarRating rating={review.rating} />
                      <time dateTime={review.date} className="text-xs text-graphite">
                        {formatDate(review.date)}
                      </time>
                    </div>
                    <h3 className="mt-3 font-display text-2xl">{review.title}</h3>
                    <p className="mt-2 leading-relaxed text-graphite">{review.body}</p>
                    <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em]">
                      {review.author}
                      {review.location && <span className="font-normal text-graphite"> — {review.location}</span>}
                    </p>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </section>
  );
}
