"use client";

import { X } from "lucide-react";
import type { ActiveFilters, FilterGroupConfig } from "@/types/filters";

interface ActiveFilterChipsProps {
  groups: FilterGroupConfig[];
  active: ActiveFilters;
  onRemove: (groupId: string, value: string) => void;
  onClearAll: () => void;
}

export function ActiveFilterChips({ groups, active, onRemove, onClearAll }: ActiveFilterChipsProps) {
  const chips = groups.flatMap((group) =>
    (active[group.id] ?? []).map((value) => ({
      groupId: group.id,
      groupLabel: group.label,
      value,
      label: group.options.find((option) => option.value === value)?.label ?? value,
    })),
  );

  if (chips.length === 0) return null;

  return (
    <div className="mb-8 flex flex-wrap items-center gap-2" aria-label="Active filters">
      {chips.map((chip) => (
        <button
          key={`${chip.groupId}-${chip.value}`}
          type="button"
          onClick={() => onRemove(chip.groupId, chip.value)}
          className="group inline-flex animate-fade-in items-center gap-2 rounded-full border border-lavender bg-lavender-soft py-1.5 pr-2 pl-3 text-xs transition-colors hover:border-lavender-deep hover:bg-lavender-deep hover:text-white"
          aria-label={`Remove filter ${chip.groupLabel}: ${chip.label}`}
        >
          <span className="text-graphite group-hover:text-white/70">{chip.groupLabel}:</span> {chip.label}
          <X className="size-3.5" aria-hidden />
        </button>
      ))}
      <button type="button" onClick={onClearAll} className="ml-2 text-xs font-medium uppercase tracking-[0.14em] underline underline-offset-4 hover:no-underline">
        Clear all
      </button>
    </div>
  );
}
