"use client";

import { useId, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import type { ActiveFilters, FilterGroupConfig, FilterOption } from "@/types/filters";
import { cn } from "@/utils/cn";

interface FilterPanelProps {
  groups: FilterGroupConfig[];
  active: ActiveFilters;
  counts: Record<string, Record<string, number>>;
  onToggle: (groupId: string, value: string) => void;
  onClearGroup: (groupId: string) => void;
}

function FilterCheckbox({
  option,
  checked,
  count,
  onToggle,
}: {
  option: FilterOption;
  checked: boolean;
  count: number;
  onToggle: () => void;
}) {
  const disabled = count === 0 && !checked;
  return (
    <li>
      <label
        className={cn(
          "group flex cursor-pointer items-center gap-3 rounded-lg px-1 py-1.5 text-sm transition-colors",
          disabled ? "cursor-not-allowed text-graphite/40" : "text-graphite hover:bg-lavender-soft/60 hover:text-black",
          checked && "text-black",
        )}
      >
        <input type="checkbox" className="peer sr-only" checked={checked} disabled={disabled} onChange={onToggle} />
        <span
          aria-hidden
          className={cn(
            "flex size-4 shrink-0 items-center justify-center rounded border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lavender-deep",
            checked ? "border-lavender-deep bg-lavender-deep text-white" : "border-lavender bg-white group-hover:border-lavender-deep",
          )}
        >
          {checked && <Check className="size-3" strokeWidth={3} />}
        </span>
        <span className="flex-1">{option.label}</span>
        <span className="text-xs tabular-nums text-graphite/60">{count}</span>
      </label>
    </li>
  );
}

function FilterGroup({
  group,
  options,
  selected,
  counts,
  onToggle,
  onClear,
}: {
  group: FilterGroupConfig;
  options: FilterOption[];
  selected: string[];
  counts: Record<string, number>;
  onToggle: (value: string) => void;
  onClear: () => void;
}) {
  const panelId = useId();
  const [open, setOpen] = useState(group.defaultOpen ?? selected.length > 0);

  const renderOption = (option: FilterOption) => (
    <FilterCheckbox
      key={option.value}
      option={option}
      checked={selected.includes(option.value)}
      count={counts[option.value] ?? 0}
      onToggle={() => onToggle(option.value)}
    />
  );

  // Preserve the configured order of sub-headings
  const sections = group.groupLabels
    ? Object.entries(group.groupLabels)
        .map(([key, label]) => ({ key, label, options: options.filter((option) => option.group === key) }))
        .filter((section) => section.options.length > 0)
    : null;

  return (
    <div className="border-b border-line py-5">
      <h3 className="font-sans">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-center justify-between text-left text-xs font-medium uppercase tracking-[0.16em]"
        >
          <span>
            {group.label}
            {selected.length > 0 && <span className="ml-2 text-lavender-deep">({selected.length})</span>}
          </span>
          <ChevronDown className={cn("size-4 transition-transform duration-300", open && "rotate-180")} aria-hidden />
        </button>
      </h3>
      {open && (
        <fieldset id={panelId} className="mt-4 animate-fade-in">
          <legend className="sr-only">Filter by {group.label}</legend>
          <div className={cn(options.length > 12 && "max-h-96 overflow-y-auto pr-2 [scrollbar-color:var(--color-lavender)_transparent] [scrollbar-width:thin]")}>
            {sections ? (
              sections.map((section) => (
                <div key={section.key} className="mb-3 last:mb-0">
                  <p className="mb-1 px-1 text-[11px] font-medium uppercase tracking-[0.14em] text-lavender-deep">{section.label}</p>
                  <ul className="space-y-0.5">{section.options.map(renderOption)}</ul>
                </div>
              ))
            ) : (
              <ul className="space-y-0.5">{options.map(renderOption)}</ul>
            )}
          </div>
          {selected.length > 0 && (
            <button type="button" onClick={onClear} className="mt-3 text-xs text-graphite underline underline-offset-4 hover:text-lavender-deep">
              Clear {group.label.toLowerCase()}
            </button>
          )}
        </fieldset>
      )}
    </div>
  );
}

/** Options to display for a group, narrowed by its `scopedBy` group's selections when present. */
function visibleOptions(group: FilterGroupConfig, active: ActiveFilters): FilterOption[] {
  const scope = group.scopedBy ? (active[group.scopedBy] ?? []) : [];
  if (scope.length === 0) return group.options;
  const selected = active[group.id] ?? [];
  return group.options.filter((option) => !option.group || scope.includes(option.group) || selected.includes(option.value));
}

export function FilterPanel({ groups, active, counts, onToggle, onClearGroup }: FilterPanelProps) {
  return (
    <div className="border-t border-line">
      {groups.map((group) => (
        <FilterGroup
          key={group.id}
          group={group}
          options={visibleOptions(group, active)}
          selected={active[group.id] ?? []}
          counts={counts[group.id] ?? {}}
          onToggle={(value) => onToggle(group.id, value)}
          onClear={() => onClearGroup(group.id)}
        />
      ))}
    </div>
  );
}
