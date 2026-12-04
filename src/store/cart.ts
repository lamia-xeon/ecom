"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { productMap } from "@/data/products";
import type { Product, Variant } from "@/lib/types";

export interface CartLine {
  slug: string;
  variantId: string;
  qty: number;
}

export interface ResolvedLine extends CartLine {
  product: Product;
  variant: Variant;
  price: number;
  compareAt?: number;
}

export const MAX_QTY = 10;

interface CartState {
  lines: CartLine[];
  coupon: string | null;
  add: (slug: string, variantId: string, qty?: number) => void;
  setQty: (variantId: string, qty: number) => void;
  remove: (variantId: string) => void;
  clear: () => void;
  setCoupon: (code: string | null) => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      coupon: null,
      add: (slug, variantId, qty = 1) =>
        set((s) => {
          const existing = s.lines.find((l) => l.variantId === variantId);
          if (existing)
            return {
              lines: s.lines.map((l) => (l.variantId === variantId ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l)),
            };
          return { lines: [...s.lines, { slug, variantId, qty: Math.min(MAX_QTY, qty) }] };
        }),
      setQty: (variantId, qty) =>
        set((s) => ({
          lines:
            qty <= 0
              ? s.lines.filter((l) => l.variantId !== variantId)
              : s.lines.map((l) => (l.variantId === variantId ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
        })),
      remove: (variantId) => set((s) => ({ lines: s.lines.filter((l) => l.variantId !== variantId) })),
      clear: () => set({ lines: [], coupon: null }),
      setCoupon: (coupon) => set({ coupon }),
    }),
    { name: "seve-cart", version: 1 },
  ),
);

/** Joins stored lines with live catalogue data, dropping anything no longer sold. */
export function resolveLines(lines: CartLine[]): ResolvedLine[] {
  return lines.flatMap((l) => {
    const product = productMap[l.slug];
    const variant = product?.variants.find((v) => v.id === l.variantId);
    if (!product || !variant) return [];
    return [{ ...l, product, variant, price: variant.price, compareAt: variant.compareAt }];
  });
}
