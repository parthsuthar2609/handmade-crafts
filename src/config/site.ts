/**
 * Central brand + store configuration.
 * Replace the placeholder values (name, logo, contact details, socials) with the real brand assets.
 */
export const siteConfig = {
  name: "Crafty World",
  tagline: "Handmade with love.",
  description:
    "Handmade resin art, candles, sketches, bouquets, hampers and personalised gifts — crafted with love in small batches.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Brand logo in /public. Width/height must match the asset's aspect ratio (491 × 411). */
  logo: {
    src: "/logo.jpg",
    alt: "Crafty World",
    width: 491,
    height: 411,
  },
  contact: {
    email: "hello@example.com",
    phone: "+91 00000 00000",
    address: "Studio address, City, Country",
    hours: "Mon – Fri, 9:00 – 17:00",
  },
  socials: [
    { name: "Instagram", href: "https://instagram.com/" },
    { name: "Pinterest", href: "https://pinterest.com/" },
    { name: "Facebook", href: "https://facebook.com/" },
  ],
  currency: "INR",
  locale: "en-IN",
  shipping: {
    /** Orders at or above this subtotal ship free */
    freeShippingThreshold: 999,
    flatRate: 79,
  },
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
] as const;

export const supportLinks = [
  { label: "FAQ", href: "/faq" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Return Policy", href: "/return-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
] as const;
