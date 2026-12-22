"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";

export default function ErrorBoundary({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container size="narrow" className="py-28 text-center md:py-40">
      <p className="eyebrow mb-6">Something went wrong</p>
      <h1 className="text-5xl md:text-7xl">We dropped a stitch.</h1>
      <p className="mx-auto mt-6 max-w-md text-graphite">An unexpected error occurred. Please try again.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button onClick={reset}>Try again</Button>
        <ButtonLink href="/" variant="secondary">
          Back home
        </ButtonLink>
      </div>
    </Container>
  );
}
