"use client";

import { useCallback, useMemo, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { DEFAULT_SORT, filterGroups } from "@/data/filters";
import { parseFilters, parseSort, serializeFilterValues } from "@/lib/filtering";
import type { ActiveFilters, SortOption } from "@/types/filters";

/**
 * Filter, sort and pagination state, kept in sync with the URL query string
 * so filtered views are shareable, bookmarkable and survive refresh.
 */
export function useProductFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const active = useMemo(() => parseFilters(new URLSearchParams(searchParams.toString())), [searchParams]);
  const sort = useMemo(() => parseSort(new URLSearchParams(searchParams.toString())), [searchParams]);
  const page = Math.max(1, Number.parseInt(searchParams.get("page") ?? "1", 10) || 1);

  const navigate = useCallback(
    (mutate: (params: URLSearchParams) => void) => {
      const params = new URLSearchParams(searchParams.toString());
      mutate(params);
      const query = params.toString();
      startTransition(() => {
        router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
      });
    },
    [pathname, router, searchParams],
  );

  const writeFilters = (params: URLSearchParams, next: ActiveFilters) => {
    for (const group of filterGroups) {
      const values = next[group.id];
      if (values && values.length > 0) params.set(group.id, serializeFilterValues(values));
      else params.delete(group.id);
    }
    params.delete("page"); // filters changed — start from the first page
  };

  const toggleFilter = useCallback(
    (groupId: string, value: string) => {
      navigate((params) => {
        const current = active[groupId] ?? [];
        const nextValues = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
        writeFilters(params, { ...active, [groupId]: nextValues });
      });
    },
    [active, navigate],
  );

  const clearGroup = useCallback(
    (groupId: string) => navigate((params) => writeFilters(params, { ...active, [groupId]: [] })),
    [active, navigate],
  );

  const clearAll = useCallback(() => navigate((params) => writeFilters(params, {})), [navigate]);

  const setSort = useCallback(
    (value: SortOption) =>
      navigate((params) => {
        if (value === DEFAULT_SORT) params.delete("sort");
        else params.set("sort", value);
        params.delete("page");
      }),
    [navigate],
  );

  const loadMore = useCallback(() => navigate((params) => params.set("page", String(page + 1))), [navigate, page]);

  return { active, sort, page, isPending, toggleFilter, clearGroup, clearAll, setSort, loadMore };
}
