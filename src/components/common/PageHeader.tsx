import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Container } from "./Container";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  breadcrumbs?: Crumb[];
}

/** Title band used at the top of inner pages. */
export function PageHeader({ eyebrow, title, description, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="border-b border-line bg-mist">
      <Container className="py-12 md:py-20">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-8" />}
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="max-w-3xl text-5xl leading-[1.02] md:text-7xl">{title}</h1>
        {description && <div className="mt-6 max-w-2xl text-base leading-relaxed text-graphite md:text-lg">{description}</div>}
      </Container>
    </section>
  );
}
