import type { Product } from "./product";

export interface FilterOption {
  value: string;
  label: string;
  /** Optional sub-heading the option is listed under (e.g. its category slug) */
  group?: string;
}

export interface FilterGroupConfig {
  /** Used as the URL query parameter key, e.g. ?category=resin,candles */
  id: string;
  label: string;
  options: FilterOption[];
  /** Returns true when the product matches the given option value */
  match: (product: Product, value: string) => boolean;
  /** Whether the group starts expanded in the sidebar */
  defaultOpen?: boolean;
  /** Labels for option `group` values; when set, options are listed under these sub-headings */
  groupLabels?: Record<string, string>;
  /**
   * Id of another filter group. When that group has selections, only options whose `group`
   * is among the selected values are shown (e.g. product types narrowed to chosen categories).
   */
  scopedBy?: string;
}

/** Selected values per filter group id */
export type ActiveFilters = Record<string, string[]>;

export type SortOption = "featured" | "price-asc" | "price-desc" | "newest" | "popularity";
