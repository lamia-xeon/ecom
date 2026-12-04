"use client";
import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/format";

export function AddToCartButton({
  product,
  variantId,
  qty = 1,
  className,
  compact,
  openDrawer = true,
}: {
  product: Product;
  variantId?: string;
  qty?: number;
  className?: string;
  compact?: boolean;
  openDrawer?: boolean;
}) {
  const add = useCart((s) => s.add);
  const setCart = useUI((s) => s.setCart);
  const toast = useUI((s) => s.toast);
  const [done, setDone] = useState(false);
  const soldOut = product.stock <= 0;

  return (
    <button
      type="button"
      disabled={soldOut}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        add(product.slug, variantId ?? product.variants[0].id, qty);
        setDone(true);
        setTimeout(() => setDone(false), 1400);
        if (openDrawer) setCart(true);
        else toast(`${product.name} added to bag`);
      }}
      className={cn(compact ? "btn-primary px-4 py-2.5 text-xs" : "btn-primary", "relative overflow-hidden", className)}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={done ? "done" : soldOut ? "out" : "add"}
          className="inline-flex items-center gap-2"
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {done ? <Check size={15} /> : <ShoppingBag size={15} strokeWidth={1.6} />}
          {soldOut ? "Sold out" : done ? "Added" : compact ? "Add" : "Add to bag"}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
