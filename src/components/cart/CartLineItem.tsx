"use client";
import Link from "next/link";
import { X } from "lucide-react";
import { useCart, type ResolvedLine, MAX_QTY } from "@/store/cart";
import { brandMap } from "@/data/brands";
import { ProductVisual } from "@/components/product/ProductVisual";
import { QtyStepper } from "@/components/ui/QtyStepper";
import { formatPrice } from "@/lib/format";

export function CartLineItem({ line, onNavigate }: { line: ResolvedLine; onNavigate?: () => void }) {
  const { setQty, remove } = useCart();
  return (
    <li className="flex gap-4 py-5">
      <Link href={`/product/${line.slug}/`} onClick={onNavigate} className="h-28 w-[88px] shrink-0 overflow-hidden rounded-2xl bg-bone">
        <ProductVisual product={line.product} />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="eyebrow !text-[10px]">{brandMap[line.product.brand]?.name}</p>
            <Link href={`/product/${line.slug}/`} onClick={onNavigate} className="font-display text-lg leading-tight hover:underline">
              {line.product.name}
            </Link>
            <p className="mt-0.5 text-xs text-stone">{line.variant.label}</p>
          </div>
          <button onClick={() => remove(line.variantId)} className="-mt-1 -mr-1 rounded-full p-1.5 text-stone hover:bg-bone hover:text-ink" aria-label={`Remove ${line.product.name}`}>
            <X size={15} />
          </button>
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <QtyStepper size="sm" value={line.qty} min={0} max={MAX_QTY} onChange={(n) => setQty(line.variantId, n)} label={`Quantity of ${line.product.name}`} />
          <div className="text-right">
            <p className="text-sm font-medium tabular-nums">{formatPrice(line.price * line.qty)}</p>
            {line.compareAt && line.compareAt > line.price && <s className="text-[11px] text-stone tabular-nums">{formatPrice(line.compareAt * line.qty)}</s>}
          </div>
        </div>
      </div>
    </li>
  );
}
