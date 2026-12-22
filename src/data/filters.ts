import type { FilterGroupConfig, SortOption } from "@/types/filters";
import { categories } from "./categories";

/**
 * Filter configuration for the /products page.
 *
 * Every group is fully data-driven: to add, remove or rename filters, edit this array only.
 * - `id` becomes the URL query key (e.g. ?category=resin,candles)
 * - `options` are the selectable values
 * - `match` decides whether a product matches one selected value
 *
 * Values within a group are OR-ed; different groups are AND-ed.
 * Categories and product types come from `categories.ts`.
 */

interface PriceBucket {
  value: string;
  label: string;
  min: number;
  max: number;
}

const priceBuckets: PriceBucket[] = [
  { value: "under-500", label: "Under ₹500", min: 0, max: 500 },
  { value: "500-1000", label: "₹500 – ₹1,000", min: 500, max: 1000 },
  { value: "1000-2000", label: "₹1,000 – ₹2,000", min: 1000, max: 2000 },
  { value: "over-2000", label: "Over ₹2,000", min: 2000, max: Number.POSITIVE_INFINITY },
];

export const filterGroups: FilterGroupConfig[] = [
  {
    id: "category",
    label: "Category",
    defaultOpen: true,
    options: categories.map((category) => ({ value: category.slug, label: category.name })),
    match: (product, value) => product.category === value,
  },
  {
    id: "type",
    label: "Product Type",
    scopedBy: "category",
    groupLabels: Object.fromEntries(categories.map((category) => [category.slug, category.name])),
    options: categories.flatMap((category) =>
      category.subcategories.map((sub) => ({ value: sub.value, label: sub.label, group: category.slug })),
    ),
    match: (product, value) => product.productType === value,
  },
  {
    id: "price",
    label: "Price",
    defaultOpen: true,
    options: priceBuckets.map(({ value, label }) => ({ value, label })),
    match: (product, value) => {
      const bucket = priceBuckets.find((item) => item.value === value);
      return bucket ? product.price >= bucket.min && product.price < bucket.max : false;
    },
  },
  {
    id: "collection",
    label: "Collections",
    options: [
      { value: "best-sellers", label: "Best Sellers" },
      { value: "new-arrivals", label: "New Arrivals" },
      { value: "on-sale", label: "On Sale" },
    ],
    match: (product, value) => {
      if (value === "best-sellers") return Boolean(product.isBestSeller);
      if (value === "new-arrivals") return Boolean(product.isNew);
      if (value === "on-sale") return product.compareAtPrice !== undefined && product.compareAtPrice > product.price;
      return false;
    },
  },
  {
    id: "availability",
    label: "Availability",
    options: [
      { value: "in-stock", label: "In Stock" },
      { value: "out-of-stock", label: "Out of Stock" },
    ],
    match: (product, value) => (value === "in-stock" ? product.stock > 0 : product.stock <= 0),
  },
];

export const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "popularity", label: "Popularity" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export const DEFAULT_SORT: SortOption = "featured";

/** Number of products shown initially and added per "Load more" click */
export const PRODUCTS_PAGE_SIZE = 12;
