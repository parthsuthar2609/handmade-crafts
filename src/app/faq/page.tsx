import type { Metadata } from "next";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { faqSections } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about our handmade products, orders, shipping, returns and care.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqSections.flatMap((section) =>
      section.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    ),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHeader
        eyebrow="Help centre"
        title="Frequently asked questions"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />
      <Container size="narrow" className="py-16 md:py-24">
        {faqSections.map((section) => (
          <section key={section.title} aria-label={section.title} className="mb-16 last:mb-0">
            <h2 className="mb-6 text-3xl md:text-4xl">{section.title}</h2>
            <div className="border-t border-line">
              {section.items.map((item) => (
                <details key={item.question} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-medium transition-colors hover:text-graphite [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <span aria-hidden className="relative size-3 shrink-0 before:absolute before:top-1/2 before:left-0 before:h-px before:w-3 before:bg-black after:absolute after:top-0 after:left-1/2 after:h-3 after:w-px after:bg-black after:transition-transform group-open:after:scale-y-0" />
                  </summary>
                  <p className="pb-6 leading-relaxed text-graphite">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
        <div className="mt-20 bg-mist p-10 text-center">
          <h2 className="text-3xl">Still have a question?</h2>
          <p className="mt-3 text-graphite">Our team usually replies within one business day.</p>
          <ButtonLink href="/contact-us" className="mt-8">
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
