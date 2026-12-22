"use client";

import { useId } from "react";
import { ChevronDown } from "lucide-react";
import { sortOptions } from "@/data/filters";
import type { SortOption } from "@/types/filters";

export function SortSelect({ value, onChange }: { value: SortOption; onChange: (value: SortOption) => void }) {
  const id = useId();
  return (
    <div className="flex min-w-0 items-center justify-end gap-3">
      <label htmlFor={id} className="hidden text-xs uppercase tracking-[0.14em] text-graphite sm:block">
        Sort by
      </label>
      <div className="relative min-w-0">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value as SortOption)}
          className="h-11 w-full max-w-44 min-w-0 appearance-none truncate rounded-full border border-line bg-white pr-9 pl-4 text-[11px] font-medium uppercase tracking-[0.08em] transition-colors hover:border-lavender-deep focus:border-lavender-deep focus:outline-none sm:text-xs sm:tracking-[0.12em]"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2" aria-hidden />
      </div>
    </div>
  );
}
