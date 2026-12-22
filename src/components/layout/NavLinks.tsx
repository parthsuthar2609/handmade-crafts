"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/config/site";
import { cn } from "@/utils/cn";

function isActive(href: string, pathname: string | null) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function NavList({ pathname }: { pathname?: string | null }) {
  return (
    <ul className="flex items-center gap-6 xl:gap-10">
      {mainNav.map((item) => {
        const active = isActive(item.href, pathname ?? null);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors",
                "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-lavender-deep after:transition-transform after:duration-300 hover:after:scale-x-100",
                active ? "text-lavender-deep after:scale-x-100" : "text-graphite hover:text-lavender-deep",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Desktop navigation with active-link state. */
export function NavLinks() {
  const pathname = usePathname();
  return <NavList pathname={pathname} />;
}
