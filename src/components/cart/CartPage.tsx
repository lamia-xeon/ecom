"use client";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useCart, resolveLines } from "@/store/cart";
import { computeTotals } from "@/lib/pricing";
import { useMounted } from "@/lib/hooks";
import { products } from "@/data/products";
import { sortProducts } from "@/lib/catalog";
import { CartLineItem } from "./CartLineItem";
import { CouponField, FreeDeliveryBar, TotalsTable } from "./CartSummary";
import { ProductCard } from "@/components/product/ProductCard";

export function CartPage() {
  const mounted = useMounted();
  const raw = useCart((s) => s.lines);
  const coupon = useCart((s) => s.coupon);
  const lines = resolveLines(raw);
  const totals = computeTotals(lines, coupon);
  const inCart = new Set(lines.map((l) => l.slug));
  const upsell = sortProducts(products.filter((p) => !inCart.has(p.slug) && p.stock > 0), "popular").slice(0, 4);

  if (!mounted) return <div className="container-lux h-[50vh]" aria-busy />;

  return (
    <>
      <div className="container-lux pt-10 md:pt-16">
        <h1 className="text-5xl md:text-7xl">
          Your bag {lines.length > 0 && <span className="font-sans text-xl text-stone">({lines.reduce((n, l) => n + l.qty, 0)} items)</span>}
        </h1>
        {lines.length === 0 ? (
          <div className="mt-12 flex flex-col items-center rounded-[28px] border border-dashed border-line py-24 text-center">
            <ShoppingBag size={36} strokeWidth={1.2} />
            <p className="mt-5 font-display text-3xl">Nothing here yet</p>
            <p className="mt-2 text-stone">Your bag is saved on this device, so you can come back anytime.</p>
            <Link href="/shop/" className="btn-primary mt-8">
              Start shopping
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <FreeDeliveryBar remaining={totals.freeDeliveryRemaining} />
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {lines.map((l) => (
                  <CartLineItem key={l.variantId} line={l} />
                ))}
              </ul>
              <Link href="/shop/" className="mt-6 inline-flex items-center gap-2 text-sm underline underline-offset-4">
                Continue shopping
              </Link>
            </div>
            <aside className="lg:col-span-4">
              <div className="space-y-6 rounded-[28px] bg-bone/60 p-6 md:p-8 lg:sticky lg:top-28">
                <h2 className="text-2xl">Summary</h2>
                <CouponField />
                <TotalsTable lines={lines} method={null} />
                <p className="text-xs text-stone">Estimate shown for delivery inside Dhaka. Choose your delivery method at checkout.</p>
                <Link href="/checkout/" className="btn-primary w-full">
                  Checkout <ArrowRight size={16} />
                </Link>
                <div className="flex flex-wrap justify-center gap-2 text-[10px] text-stone">
                  {["COD", "bKash", "Nagad", "Card"].map((m) => (
                    <span key={m} className="rounded border border-line px-2 py-1 font-mono tracking-wider uppercase">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
      <section className="container-lux mt-24">
        <h2 className="mb-10 text-3xl md:text-4xl">{lines.length ? "Complete your routine" : "Bestsellers"}</h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {upsell.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
