import { siteConfig } from "@/config/site";

export interface FaqSection {
  title: string;
  items: { question: string; answer: string }[];
}

export const faqSections: FaqSection[] = [
  {
    title: "Orders & products",
    items: [
      {
        question: "Is everything really handmade?",
        answer:
          "Yes. Every item is made by hand in our small studio. Because of this, sizes, colours and finishes may vary slightly from the photos — that's what makes each piece unique.",
      },
      {
        question: "Can I change or cancel my order?",
        answer:
          "We can change or cancel an order within 12 hours of it being placed. After that, your piece may already be packed by the maker. Contact us as soon as possible and we'll do our best.",
      },
      {
        question: "Do you offer gift wrapping?",
        answer: "Every order is wrapped in recycled tissue and card. You can add a gift note in the order notes at checkout.",
      },
    ],
  },
  {
    title: "Shipping",
    items: [
      {
        question: "How long does shipping take?",
        answer:
          "Most orders are dispatched within 2–4 business days. Domestic delivery typically takes 3–5 business days; international delivery 7–14 business days.",
      },
      {
        question: "Do you offer free shipping?",
        answer: `Yes — standard shipping is free on orders over $${siteConfig.shipping.freeShippingThreshold}. Below that, a flat rate of $${siteConfig.shipping.flatRate} applies.`,
      },
      {
        question: "Do you ship internationally?",
        answer: "We ship to most countries. Import duties and taxes may be charged by your local customs office.",
      },
    ],
  },
  {
    title: "Returns & care",
    items: [
      {
        question: "What is your return policy?",
        answer: "Unused items in original packaging can be returned within 30 days of delivery for a full refund. See our Return Policy for details.",
      },
      {
        question: "My item arrived damaged — what should I do?",
        answer: "We're so sorry. Email us a photo within 7 days of delivery and we'll send a replacement or full refund.",
      },
      {
        question: "How do I care for resin and candles?",
        answer:
          "Each product page lists care instructions. In general: wipe resin pieces with a soft dry cloth and keep them out of direct sunlight, and trim candle wicks to 5 mm before every burn.",
      },
    ],
  },
];
