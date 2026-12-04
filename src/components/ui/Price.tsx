import { discountPercent, formatPrice, cn } from "@/lib/format";

export function Price({ price, compareAt, className, large }: { price: number; compareAt?: number; className?: string; large?: boolean }) {
  const off = discountPercent(price, compareAt);
  return (
    <div className={cn("flex items-baseline gap-2", className)}>
      <span className={cn("font-medium tabular-nums", large ? "text-2xl" : "text-sm")}>{formatPrice(price)}</span>
      {off > 0 && (
        <>
          <s className={cn("text-stone tabular-nums", large ? "text-base" : "text-xs")}>
            <span className="sr-only">Was </span>
            {formatPrice(compareAt!)}
          </s>
          <span className="rounded-full bg-clay/10 px-2 py-0.5 text-[10px] font-medium text-clay">−{off}%</span>
        </>
      )}
    </div>
  );
}
