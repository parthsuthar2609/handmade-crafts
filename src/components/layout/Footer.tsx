import Link from "next/link";
import { Lock, Mail, MapPin, Phone } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Logo } from "@/components/common/Logo";
import { NewsletterForm } from "@/components/common/NewsletterForm";
import { SocialIcon } from "@/components/common/SocialIcon";
import { mainNav, siteConfig, supportLinks } from "@/config/site";
import { categories } from "@/data/categories";
import { CopyrightYear } from "./CopyrightYear";

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="mb-5 font-sans text-xs font-medium uppercase tracking-[0.2em]">{title}</h2>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-graphite transition-colors hover:text-lavender-deep">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { contact, socials, name, description } = siteConfig;
  return (
    <footer className="mt-auto border-t border-line bg-gradient-to-b from-lavender-soft to-mist">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12 [&>*]:min-w-0">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-graphite">{description}</p>
            <div className="mt-8">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em]">Join our newsletter</p>
              <p className="mb-2 text-sm text-graphite">New collections, studio stories and early access.</p>
              <NewsletterForm className="max-w-sm" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8 [&>*]:min-w-0">
            <FooterColumn title="Quick Links" links={[...mainNav, { label: "Cart", href: "/cart" }]} />
            <FooterColumn
              title="Shop"
              links={categories.map((category) => ({ label: category.name, href: `/products?category=${category.slug}` }))}
            />
            <FooterColumn title="Support" links={[...supportLinks]} />
            <div className="col-span-2 sm:col-span-1">
              <h2 className="mb-5 font-sans text-xs font-medium uppercase tracking-[0.2em]">Contact</h2>
              <address className="space-y-3 text-sm not-italic text-graphite">
                <a href={`mailto:${contact.email}`} className="flex items-start gap-2 break-all hover:text-lavender-deep">
                  <Mail className="mt-0.5 size-4 shrink-0" aria-hidden /> {contact.email}
                </a>
                <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="flex items-start gap-2 hover:text-black">
                  <Phone className="mt-0.5 size-4 shrink-0" aria-hidden /> {contact.phone}
                </a>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden /> {contact.address}
                </p>
              </address>
              <ul className="mt-6 flex items-center gap-3" aria-label="Social media">
                {socials.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={social.name}
                      className="flex size-9 items-center justify-center rounded-full border border-line bg-white transition-colors hover:border-lavender-deep hover:bg-lavender-deep hover:text-white"
                    >
                      <SocialIcon name={social.name} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 text-xs text-graphite md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear /> {name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <li>
              <Link href="/privacy-policy" className="hover:text-black">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" className="hover:text-black">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/shipping-policy" className="hover:text-black">
                Shipping
              </Link>
            </li>
            <li>
              <ButtonLink href="/admin" variant="secondary" size="sm">
                <Lock className="size-3.5" aria-hidden /> Admin login
              </ButtonLink>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
