"use client";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/format";

export function QtyStepper({
  value,
  onChange,
  max = 10,
  min = 1,
  size = "md",
  label = "Quantity",
}: {
  value: number;
  onChange: (n: number) => void;
  max?: number;
  min?: number;
  size?: "sm" | "md";
  label?: string;
}) {
  const btn = cn("grid place-items-center rounded-full transition hover:bg-bone disabled:opacity-30", size === "sm" ? "h-7 w-7" : "h-10 w-10");
  return (
    <div className="inline-flex items-center rounded-full border border-line" role="group" aria-label={label}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Decrease quantity">
        <Minus size={14} />
      </button>
      <span className={cn("text-center tabular-nums", size === "sm" ? "w-6 text-xs" : "w-8 text-sm")} aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity">
        <Plus size={14} />
      </button>
    </div>
  );
}
