import { siteConfig } from "@/config/site";

const currencyFormatter = new Intl.NumberFormat(siteConfig.locale, {
  style: "currency",
  currency: siteConfig.currency,
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatPrice(amount: number): string {
  return currencyFormatter.format(amount);
}

export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat(siteConfig.locale, { year: "numeric", month: "long", day: "numeric" }).format(
    new Date(`${isoDate}T00:00:00Z`),
  );
}

export function getDiscountPercent(price: number, compareAtPrice?: number): number | null {
  if (!compareAtPrice || compareAtPrice <= price) return null;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteConfig.url).toString();
}
