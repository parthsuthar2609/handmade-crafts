import type { ReactNode } from "react";
import { Container } from "./Container";
import { PageHeader } from "./PageHeader";

interface LegalPageProps {
  title: string;
  /** Human-readable "last updated" date */
  updated: string;
  intro?: ReactNode;
  children: ReactNode;
}

/** Shared layout for policy pages (shipping, returns, privacy, terms). */
export function LegalPage({ title, updated, intro, children }: LegalPageProps) {
  return (
    <>
      <PageHeader
        eyebrow={`Last updated ${updated}`}
        title={title}
        description={intro}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: title }]}
      />
      <Container size="narrow" className="py-16 md:py-24">
        <article className="prose-legal">{children}</article>
        <p className="mt-16 border-t border-line pt-8 text-xs text-graphite">
          This policy is a template and should be reviewed by a legal professional before launch.
        </p>
      </Container>
    </>
  );
}
