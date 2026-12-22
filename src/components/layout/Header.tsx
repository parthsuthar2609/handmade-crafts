import { Suspense } from "react";
import { Container } from "@/components/common/Container";
import { Logo } from "@/components/common/Logo";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/utils/format";
import { CartButton } from "./CartButton";
import { MobileMenu } from "./MobileMenu";
import { NavLinks, NavList } from "./NavLinks";

export function Header() {
  return (
    <>
      <div className="bg-gradient-to-r from-plum via-lavender-deep to-plum text-white">
        <Container className="flex min-h-9 items-center justify-center py-2 text-center text-[10px] font-medium uppercase tracking-[0.12em] sm:text-[11px] sm:tracking-[0.18em]">
          <p>
            ✿ Free shipping over {formatPrice(siteConfig.shipping.freeShippingThreshold)}
            <span className="hidden sm:inline"> · Handmade with love</span> ✿
          </p>
        </Container>
      </div>
      <header className="sticky top-0 z-50 border-b border-line bg-white/95 shadow-sm shadow-lavender/10 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <Container className="grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4 sm:h-20 lg:h-24 lg:grid-cols-[auto_1fr_auto] lg:gap-8">
          <div className="flex items-center lg:hidden">
            <MobileMenu />
          </div>
          <Logo priority className="justify-self-center lg:justify-self-start" />
          <nav aria-label="Main" className="hidden justify-self-center lg:block">
            <Suspense fallback={<NavList />}>
              <NavLinks />
            </Suspense>
          </nav>
          <div className="flex items-center justify-self-end">
            <CartButton />
          </div>
        </Container>
      </header>
    </>
  );
}
