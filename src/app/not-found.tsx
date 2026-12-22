import type { Metadata } from "next";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <Container size="narrow" className="py-28 text-center md:py-40">
      <p className="eyebrow mb-6">Error 404</p>
      <h1 className="text-6xl md:text-8xl">Page not found</h1>
      <p className="mx-auto mt-6 max-w-md text-graphite">
        The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back to something beautiful.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Back home</ButtonLink>
        <ButtonLink href="/products" variant="secondary">
          Shop products
        </ButtonLink>
      </div>
    </Container>
  );
}
