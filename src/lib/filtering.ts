import { DEFAULT_SORT, filterGroups, sortOptions } from "@/data/filters";
import type { ActiveFilters, FilterGroupConfig, SortOption } from "@/types/filters";
import type { Product } from "@/types/product";

const VALUE_SEPARATOR = ",";

/** Reads filter selections from URL search params, ignoring unknown keys and values. */
export function parseFilters(params: URLSearchParams, groups: FilterGroupConfig[] = filterGroups): ActiveFilters {
  const active: ActiveFilters = {};
  for (const group of groups) {
    const raw = params.get(group.id);
    if (!raw) continue;
    const allowed = new Set(group.options.map((option) => option.value));
    const values = raw.split(VALUE_SEPARATOR).filter((value) => allowed.has(value));
    if (values.length > 0) active[group.id] = Array.from(new Set(values));
  }
  return active;
}

export function parseSort(params: URLSearchParams): SortOption {
  const raw = params.get("sort");
  return sortOptions.some((option) => option.value === raw) ? (raw as SortOption) : DEFAULT_SORT;
}

export function serializeFilterValues(values: string[]): string {
  return values.join(VALUE_SEPARATOR);
}

function matchesGroup(product: Product, group: FilterGroupConfig, values: string[] | undefined): boolean {
  if (!values || values.length === 0) return true;
  return values.some((value) => group.match(product, value));
}

/** Applies all active filters. Values within a group are OR-ed, groups are AND-ed. */
export function applyFilters(
  items: Product[],
  active: ActiveFilters,
  groups: FilterGroupConfig[] = filterGroups,
  /** Skip one group — used to compute facet counts for that group */
  excludeGroupId?: string,
): Product[] {
  return items.filter((product) =>
    groups.every((group) => group.id === excludeGroupId || matchesGroup(product, group, active[group.id])),
  );
}

/** Number of products each option would yield, given the selections in all other groups. */
export function getFacetCounts(
  items: Product[],
  active: ActiveFilters,
  groups: FilterGroupConfig[] = filterGroups,
): Record<string, Record<string, number>> {
  const counts: Record<string, Record<string, number>> = {};
  for (const group of groups) {
    const base = applyFilters(items, active, groups, group.id);
    counts[group.id] = {};
    for (const option of group.options) {
      counts[group.id][option.value] = base.filter((product) => group.match(product, option.value)).length;
    }
  }
  return counts;
}

export function sortProducts(items: Product[], sort: SortOption): Product[] {
  const sorted = [...items];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "newest":
      return sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    case "popularity":
      return sorted.sort((a, b) => b.popularity - a.popularity);
    case "featured":
    default:
      // Featured: in-stock first, then best sellers / trending, then popularity
      return sorted.sort((a, b) => {
        const stockDiff = Number(b.stock > 0) - Number(a.stock > 0);
        if (stockDiff !== 0) return stockDiff;
        const score = (p: Product) => Number(Boolean(p.isBestSeller)) * 2 + Number(Boolean(p.isTrending));
        return score(b) - score(a) || b.popularity - a.popularity;
      });
  }
}

export function countActiveFilters(active: ActiveFilters): number {
  return Object.values(active).reduce((total, values) => total + values.length, 0);
}
