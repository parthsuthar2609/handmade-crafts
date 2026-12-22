import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review the handmade pieces in your cart.",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <>
      <PageHeader title="Your cart" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
      <Container className="py-12 md:py-16">
        <CartView />
      </Container>
    </>
  );
}
