"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { Menu } from "lucide-react";
import { Drawer } from "@/components/common/Drawer";
import { SocialIcon } from "@/components/common/SocialIcon";
import { mainNav, siteConfig, supportLinks } from "@/config/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="-ml-2 inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-lavender-soft lg:hidden"
        aria-label="Open menu"
        aria-expanded={open}
        aria-haspopup="dialog"
      >
        <Menu className="size-6" strokeWidth={1.5} aria-hidden />
      </button>
      <Drawer
        open={open}
        onClose={close}
        title="Menu"
        side="left"
        footer={
          <div className="flex items-center gap-4">
            {siteConfig.socials.map((social) => (
              <a key={social.name} href={social.href} target="_blank" rel="noreferrer noopener" aria-label={social.name} className="flex size-10 items-center justify-center rounded-full border border-line transition-colors hover:border-lavender-deep hover:bg-lavender-deep hover:text-white">
                <SocialIcon name={social.name} className="size-5" />
              </a>
            ))}
          </div>
        }
      >
        <nav aria-label="Mobile">
          <ul className="space-y-1">
            {[...mainNav, { label: "Cart", href: "/cart" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close} className="block border-b border-line py-3 font-display text-3xl transition-colors hover:text-lavender-deep">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="eyebrow mt-10 mb-4">Help</p>
          <ul className="space-y-3">
            {supportLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close} className="text-sm text-graphite hover:text-lavender-deep">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Drawer>
    </>
  );
}
