import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Suspense } from "react";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";

export const metadata: Metadata = { title: "Thank you", robots: { index: false, follow: false } };

async function OrderNumber({ searchParams }: { searchParams: PageProps<"/thank-you">["searchParams"] }) {
  const { order } = await searchParams;
  // Anyone can type a web address, so only show something shaped like an order number.
  if (typeof order !== "string" || !/^[0-9A-F]{6}$/.test(order)) return null;
  return <p className="font-medium">Order number: {order}</p>;
}

export default function ThankYouPage({ searchParams }: PageProps<"/thank-you">) {
  return (
    <Container size="narrow" className="py-20 md:py-28">
      <div className="flex flex-col items-center gap-5 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-black text-white">
          <Check className="size-6" aria-hidden />
        </span>
        <h1 className="text-4xl md:text-5xl">Thank you for your order</h1>
        <Suspense>
          <OrderNumber searchParams={searchParams} />
        </Suspense>
        <p className="text-graphite">Your order has been placed. We&apos;ll contact you to confirm it.</p>
        <ButtonLink href="/products" className="mt-4">
          Continue shopping
        </ButtonLink>
      </div>
    </Container>
  );
}
