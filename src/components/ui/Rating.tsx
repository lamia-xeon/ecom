import { Star } from "lucide-react";
import { cn } from "@/lib/format";

export function Rating({ value, count, size = 12, className }: { value: number; count?: number; size?: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-1.5 text-xs text-stone", className)}>
      <span className="flex" aria-label={`Rated ${value} out of 5`} role="img">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            width={size}
            height={size}
            strokeWidth={1.5}
            className={i <= Math.round(value) ? "fill-ink text-ink" : "text-ink/30"}
            aria-hidden
          />
        ))}
      </span>
      <span>
        {value.toFixed(1)}
        {count != null && <span className="text-stone/70"> ({count})</span>}
      </span>
    </div>
  );
}
