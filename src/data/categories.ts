import type { Category } from "@/types/product";

/**
 * Store categories and their sub-categories (shown as "Product Type" filters).
 * A product's `category` must match a category `slug`, and its `productType` must match one of
 * that category's `subcategories[].value`.
 */
export const categories: Category[] = [
  {
    slug: "resin",
    name: "Resin",
    description: "Clocks, frames, keychains, jewellery and keepsakes set in resin.",
    image: { src: "/images/categories/resin.svg", alt: "Ocean-blue resin wall clock with gold flakes" },
    subcategories: [
      { value: "wall-clock", label: "Wall Clock" },
      { value: "photo-frame", label: "Photo Frame" },
      { value: "stands", label: "Stands" },
      { value: "varmala-preservation", label: "Varmala Preservation" },
      { value: "alphabet-keychains", label: "Alphabet Keychains" },
      { value: "coffee-beans-keychains", label: "Coffee Beans Keychains" },
      { value: "name-god-keychains", label: "Name and God Keychains" },
      { value: "teddy-keychains", label: "Teddy Keychains" },
      { value: "dog-tag", label: "Dog Tag" },
      { value: "tissue-holder", label: "Tissue Holder" },
      { value: "tea-light-holder", label: "Tea Light Holder" },
      { value: "ganpati-frame", label: "Ganpati Frame" },
      { value: "earrings", label: "Earrings" },
      { value: "jewellery", label: "Jewellery" },
      { value: "tray", label: "Tray" },
      { value: "chains", label: "Chains" },
      { value: "mirror-decor", label: "Mirror Decor" },
      { value: "bookmarks", label: "Bookmarks" },
      { value: "pens", label: "Pens" },
      { value: "thali", label: "Thali" },
      { value: "car-hangings", label: "Car Hangings" },
      { value: "bangles", label: "Bangles" },
      { value: "flower-candle-holder", label: "Flower Candle Holder" },
      { value: "name-stand", label: "Name Stand" },
      { value: "bowls", label: "Bowls" },
      { value: "magnetic-polaroid-photo", label: "Magnetic Polaroid Photo" },
      { value: "name-plate", label: "Name Plate" },
    ],
  },
  {
    slug: "candles",
    name: "Candles",
    description: "Hand-poured teddy, rose, gel and message candles.",
    image: { src: "/images/categories/candles.svg", alt: "Hand-poured rose-shaped candle" },
    subcategories: [
      { value: "teddy-candles", label: "Teddy Candles" },
      { value: "rose-candles", label: "Rose Candles" },
      { value: "daisy-candles", label: "Daisy Candles" },
      { value: "secret-message-candles", label: "Secret Message Candles" },
      { value: "gel-candles", label: "Gel Candles" },
      { value: "coffee-ice-latte-candle", label: "Coffee Ice Latte Candle" },
      { value: "customised-candles", label: "Customised Candles" },
    ],
  },
  {
    slug: "sketches",
    name: "Sketches",
    description: "Hand-drawn pencil portraits from your photo — with or without a frame.",
    image: { src: "/images/categories/sketches.svg", alt: "Framed pencil portrait sketch" },
    subcategories: [
      { value: "portrait-sketch", label: "Portrait Sketch" },
      { value: "couple-sketch", label: "Couple Sketch" },
    ],
  },
  {
    slug: "paintings",
    name: "Paintings",
    description: "Original canvas and dot-art paintings.",
    image: { src: "/images/categories/paintings.svg", alt: "Lavender field painting on an easel" },
    subcategories: [
      { value: "canvas-painting", label: "Canvas Painting" },
      { value: "dot-painting", label: "Dot Painting" },
    ],
  },
  {
    slug: "bouquets",
    name: "Bouquets",
    description: "Chocolate, teddy, photo, velvet and fresh flower bouquets.",
    image: { src: "/images/categories/bouquets.svg", alt: "Flower bouquet wrapped in lavender paper" },
    subcategories: [
      { value: "chocolate-bouquets", label: "Chocolate Bouquets" },
      { value: "velvet-flower-bouquets", label: "Velvet Flower Bouquets" },
      { value: "teddy-bouquets", label: "Teddy Bouquets" },
      { value: "real-flowers-bouquet", label: "Real Flowers Bouquet" },
      { value: "photo-bouquet", label: "Photo Bouquet" },
      { value: "velvet-pipes-bouquet", label: "Velvet Pipes Bouquet" },
      { value: "customised-bouquets", label: "Customised Bouquets" },
    ],
  },
  {
    slug: "velvet-pipes",
    name: "Velvet Pipes",
    description: "Everlasting flowers, mini pots and purses twisted from velvet pipe cleaners.",
    image: { src: "/images/categories/velvet-pipes.svg", alt: "Velvet pipe-cleaner flowers in a glass" },
    subcategories: [
      { value: "velvet-flowers", label: "Flowers" },
      { value: "mini-pots", label: "Mini Pots" },
      { value: "purses", label: "Purses" },
    ],
  },
  {
    slug: "hampers",
    name: "Hampers",
    description: "Curated Rakhi hampers for sisters and brothers.",
    image: { src: "/images/categories/hampers.svg", alt: "Rakhi gift hamper basket" },
    subcategories: [
      { value: "rakhi-hampers-sisters", label: "Rakhi Hampers for Sisters" },
      { value: "rakhi-hampers-brothers", label: "Rakhi Hampers for Brothers" },
    ],
  },
  {
    slug: "festive",
    name: "Festive",
    description: "Gifts and decor for Valentine's, Rakshabandhan, Navratri and Diwali.",
    image: { src: "/images/categories/festive.svg", alt: "Decorated Diwali diyas with rangoli" },
    subcategories: [
      { value: "valentine", label: "Valentine" },
      { value: "rakshabandhan", label: "Rakshabandhan" },
      { value: "navratri", label: "Navratri" },
      { value: "diwali", label: "Diwali" },
    ],
  },
  {
    slug: "other-products",
    name: "Other Products",
    description: "Pearl swings for Kanha ji and other handmade specials.",
    image: { src: "/images/categories/other-products.svg", alt: "Pearl swing for Kanha ji" },
    subcategories: [{ value: "pearl-swing", label: "Pearl Swing for Kanha ji" }],
  },
  {
    slug: "customised",
    name: "Customised",
    description: "Send us your photo and idea — we'll handcraft it for you.",
    image: { src: "/images/categories/customised.svg", alt: "Gift box with a personalised photo frame" },
    subcategories: [{ value: "custom-order", label: "Custom Order" }],
  },
];

export function getCategoryName(slug: string): string {
  return categories.find((category) => category.slug === slug)?.name ?? slug;
}

export function getSubcategoryName(value: string): string {
  for (const category of categories) {
    const match = category.subcategories.find((item) => item.value === value);
    if (match) return match.label;
  }
  return value;
}
