"use client";
import { useEffect, useState } from "react";
import { Truck, ShieldCheck, RotateCcw } from "lucide-react";
import type { Product } from "@/lib/types";
import { Price } from "@/components/ui/Price";
import { QtyStepper } from "@/components/ui/QtyStepper";
import { AddToCartButton } from "./AddToCartButton";
import { WishlistButton } from "./WishlistButton";
import { useRecent } from "@/store/recent";
import { MAX_QTY } from "@/store/cart";
import { cn } from "@/lib/format";

export function PurchasePanel({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [qty, setQty] = useState(1);
  const push = useRecent((s) => s.push);
  const variant = product.variants.find((v) => v.id === variantId)!;
  const soldOut = product.stock <= 0;

  useEffect(() => push(product.slug), [product.slug, push]);

  return (
    <div>
      <Price price={variant.price} compareAt={variant.compareAt} large />
      <p className="mt-1 text-xs text-stone">Inclusive of VAT. Delivery calculated at checkout.</p>

      {product.variants.length > 1 && (
        <fieldset className="mt-8">
          <legend className="eyebrow mb-3">Size</legend>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <label key={v.id} className={cn("cursor-pointer rounded-full border px-5 py-2.5 text-sm transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-forest", v.id === variantId ? "border-ink bg-ink text-ivory" : "border-line hover:border-ink")}>
                <input type="radio" name="variant" value={v.id} checked={v.id === variantId} onChange={() => setVariantId(v.id)} className="sr-only" />
                {v.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {product.variants.length === 1 && (
        <p className="mt-6 text-sm">
          <span className="eyebrow mr-2">Size</span>
          {variant.label}
        </p>
      )}

      <p className={cn("mt-6 flex items-center gap-2 text-sm", soldOut ? "text-clay" : "text-forest")}>
        <span className={cn("h-2 w-2 rounded-full", soldOut ? "bg-clay" : product.stock < 10 ? "bg-[#d1a246]" : "bg-forest")} />
        {soldOut ? "Out of stock. Check back soon." : product.stock < 10 ? `Only ${product.stock} left` : "In stock, ready to dispatch"}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <QtyStepper value={qty} onChange={setQty} max={Math.min(MAX_QTY, Math.max(1, product.stock))} />
        <AddToCartButton product={product} variantId={variantId} qty={qty} className="min-w-[180px] flex-1" />
        <WishlistButton slug={product.slug} name={product.name} withLabel />
      </div>

      <ul className="mt-8 grid gap-3 rounded-2xl bg-bone/60 p-5 text-sm">
        <li className="flex items-center gap-3">
          <Truck size={17} strokeWidth={1.4} /> Free delivery over ৳5,000 · 1–2 days in Dhaka
        </li>
        <li className="flex items-center gap-3">
          <ShieldCheck size={17} strokeWidth={1.4} /> Authentic, sourced from the brand
        </li>
        <li className="flex items-center gap-3">
          <RotateCcw size={17} strokeWidth={1.4} /> 7-day returns on unopened products
        </li>
      </ul>
    </div>
  );
}
