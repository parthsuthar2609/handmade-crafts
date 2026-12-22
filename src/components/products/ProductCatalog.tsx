"use client";

import { useCallback, useMemo, useState } from "react";
import { PackageSearch, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Drawer } from "@/components/common/Drawer";
import { EmptyState } from "@/components/common/EmptyState";
import { ActiveFilterChips } from "@/components/filters/ActiveFilterChips";
import { FilterPanel } from "@/components/filters/FilterPanel";
import { SortSelect } from "@/components/filters/SortSelect";
import { PRODUCTS_PAGE_SIZE, filterGroups } from "@/data/filters";
import { useProductFilters } from "@/hooks/useProductFilters";
import { applyFilters, countActiveFilters, getFacetCounts, sortProducts } from "@/lib/filtering";
import type { Product } from "@/types/product";
import { cn } from "@/utils/cn";
import { ProductGrid } from "./ProductGrid";

/** Interactive catalogue: filters, chips, sorting, results and load-more — all URL-driven. */
export function ProductCatalog({ products }: { products: Product[] }) {
  const { active, sort, page, isPending, toggleFilter, clearGroup, clearAll, setSort, loadMore } = useProductFilters();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const results = useMemo(() => sortProducts(applyFilters(products, active), sort), [products, active, sort]);
  const counts = useMemo(() => getFacetCounts(products, active), [products, active]);
  const visible = results.slice(0, page * PRODUCTS_PAGE_SIZE);
  const activeCount = countActiveFilters(active);

  const panel = (
    <FilterPanel groups={filterGroups} active={active} counts={counts} onToggle={toggleFilter} onClearGroup={clearGroup} />
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-14">
      {/* Desktop sidebar */}
      <aside aria-label="Product filters" className="hidden lg:block">
        <div className="sticky top-28">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-sans text-xs font-medium uppercase tracking-[0.2em]">Filters</h2>
            {activeCount > 0 && (
              <button type="button" onClick={clearAll} className="text-xs underline underline-offset-4 hover:no-underline">
                Clear all
              </button>
            )}
          </div>
          {panel}
        </div>
      </aside>

      <div>
        {/* Toolbar */}
        <div className="mb-6 flex items-center justify-between gap-3 border-b border-line pb-6 sm:gap-4">
          <div className="flex shrink-0 items-center gap-4">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-black px-4 text-xs font-medium whitespace-nowrap uppercase tracking-[0.14em] transition-colors hover:border-lavender-deep hover:bg-lavender-soft lg:hidden"
              aria-haspopup="dialog"
            >
              <SlidersHorizontal className="size-4" aria-hidden />
              Filters{activeCount > 0 && ` (${activeCount})`}
            </button>
            <p className="hidden text-sm text-graphite sm:block" aria-live="polite">
              <span className="font-medium text-black">{results.length}</span> {results.length === 1 ? "product" : "products"}
            </p>
          </div>
          <SortSelect value={sort} onChange={setSort} />
        </div>
        <p className="mb-6 text-sm text-graphite sm:hidden" aria-live="polite">
          <span className="font-medium text-black">{results.length}</span> {results.length === 1 ? "product" : "products"}
        </p>

        <ActiveFilterChips groups={filterGroups} active={active} onRemove={toggleFilter} onClearAll={clearAll} />

        <div className={cn("transition-opacity duration-300", isPending && "opacity-50")} aria-busy={isPending}>
          {results.length === 0 ? (
            <EmptyState
              icon={PackageSearch}
              title="No products found"
              description="Try removing a filter or two to see more handmade pieces."
              action={<Button onClick={clearAll}>Clear all filters</Button>}
            />
          ) : (
            <>
              <ProductGrid products={visible} columns={3} priorityCount={3} />
              <div className="mt-16 flex flex-col items-center gap-4">
                <p className="text-xs uppercase tracking-[0.14em] text-graphite">
                  Showing {visible.length} of {results.length}
                </p>
                <div className="h-px w-48 bg-line">
                  <div className="h-px bg-black transition-all duration-500" style={{ width: `${(visible.length / results.length) * 100}%` }} />
                </div>
                {visible.length < results.length && (
                  <Button variant="secondary" onClick={loadMore} disabled={isPending} className="mt-4 min-w-48">
                    {isPending ? "Loading…" : "Load more"}
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <Drawer
        open={drawerOpen}
        onClose={closeDrawer}
        title={`Filters${activeCount > 0 ? ` (${activeCount})` : ""}`}
        footer={
          <div className="grid grid-cols-2 gap-3">
            <Button variant="secondary" onClick={clearAll} disabled={activeCount === 0}>
              Clear all
            </Button>
            <Button onClick={closeDrawer}>Show {results.length}</Button>
          </div>
        }
      >
        {panel}
      </Drawer>
    </div>
  );
}
