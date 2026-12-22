import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.name} about orders, products, wholesale or artisan partnerships.`,
  alternates: { canonical: "/contact-us" },
  openGraph: { title: `Contact ${siteConfig.name}`, url: "/contact-us" },
};

export default function ContactPage() {
  const { contact } = siteConfig;
  const details = [
    { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/[^+\d]/g, "")}` },
    { icon: MapPin, label: "Studio", value: contact.address },
    { icon: Clock, label: "Hours", value: contact.hours },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact us"
        title="We'd love to hear from you."
        description="Questions about an order, a product or working together? Send us a note and a real person will get back to you."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />
      <Container className="grid gap-16 py-16 md:py-24 lg:grid-cols-12">
        <section aria-labelledby="contact-details-heading" className="lg:col-span-4">
          <h2 id="contact-details-heading" className="text-3xl">
            Get in touch
          </h2>
          <ul className="mt-8 space-y-6">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line">
                  <Icon className="size-4" strokeWidth={1.5} aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em]">{label}</p>
                  {href ? (
                    <a href={href} className="mt-1 block text-graphite hover:text-black">
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 text-graphite">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-10 border-t border-line pt-8 text-sm text-graphite">
            Looking for a quick answer? Visit our{" "}
            <Link href="/faq" className="text-black underline underline-offset-4">
              FAQ
            </Link>
            .
          </p>
        </section>
        <section aria-labelledby="contact-form-heading" className="lg:col-span-8">
          <h2 id="contact-form-heading" className="sr-only">
            Contact form
          </h2>
          <ContactForm />
        </section>
      </Container>
    </>
  );
}
