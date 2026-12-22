"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/utils/cn";

interface QuantitySelectorProps {
  value: number;
  min?: number;
  max: number;
  onChange: (value: number) => void;
  label?: string;
  size?: "sm" | "md";
  className?: string;
}

export function QuantitySelector({ value, min = 1, max, onChange, label = "Quantity", size = "md", className }: QuantitySelectorProps) {
  const clamp = (next: number) => Math.min(Math.max(Number.isFinite(next) ? Math.floor(next) : min, min), Math.max(max, min));
  const buttonClass = cn(
    "flex items-center justify-center transition-colors hover:bg-mist disabled:cursor-not-allowed disabled:opacity-30",
    size === "sm" ? "size-9" : "size-12",
  );

  return (
    <div className={cn("inline-flex items-center border border-line", className)} role="group" aria-label={label}>
      <button type="button" className={buttonClass} onClick={() => onChange(clamp(value - 1))} disabled={value <= min} aria-label="Decrease quantity">
        <Minus className="size-3.5" aria-hidden />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        aria-label={label}
        onChange={(event) => onChange(clamp(event.target.valueAsNumber))}
        className={cn(
          "w-10 border-x border-line bg-transparent text-center text-sm font-medium [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
          size === "sm" ? "h-9" : "h-12 w-12",
        )}
      />
      <button type="button" className={buttonClass} onClick={() => onChange(clamp(value + 1))} disabled={value >= max} aria-label="Increase quantity">
        <Plus className="size-3.5" aria-hidden />
      </button>
    </div>
  );
}
