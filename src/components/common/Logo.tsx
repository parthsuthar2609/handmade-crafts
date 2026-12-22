import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/utils/cn";

/** Renders the brand logo exactly as supplied — swap /public/logo.jpg and siteConfig.logo to change it. */
export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  const { logo, name } = siteConfig;
  return (
    <Link href="/" className={cn("inline-flex shrink-0 items-center", className)} aria-label={`${name} — home`}>
      <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} preload={priority} className="h-11 w-auto rounded-lg shadow-sm ring-1 ring-line sm:h-14 sm:rounded-xl lg:h-16" />
    </Link>
  );
}
