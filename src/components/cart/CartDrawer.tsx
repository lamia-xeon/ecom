"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag, X } from "lucide-react";
import { useUI } from "@/store/ui";
import { useCart, resolveLines } from "@/store/cart";
import { computeTotals } from "@/lib/pricing";
import { useLockBody } from "@/lib/hooks";
import { CartLineItem } from "./CartLineItem";
import { FreeDeliveryBar, TotalsTable } from "./CartSummary";

export function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  const setCart = useUI((s) => s.setCart);
  const rawLines = useCart((s) => s.lines);
  const coupon = useCart((s) => s.coupon);
  const lines = resolveLines(rawLines);
  const totals = computeTotals(lines, coupon);
  const panel = useRef<HTMLDivElement>(null);
  useLockBody(open);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCart(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [open, setCart]);

  const close = () => setCart(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink/35 backdrop-blur-[2px]" onClick={close} />
          <motion.div
            ref={panel}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-ivory outline-none"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="text-2xl">
                Your bag <span className="font-sans text-sm text-stone">({lines.reduce((n, l) => n + l.qty, 0)})</span>
              </h2>
              <button onClick={close} className="grid h-10 w-10 place-items-center rounded-full hover:bg-bone" aria-label="Close bag">
                <X size={20} />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-bone">
                  <ShoppingBag size={28} strokeWidth={1.2} />
                </div>
                <p className="font-display text-2xl">Your bag is empty</p>
                <p className="text-sm text-stone">Start with our bestsellers, or shop by skin concern.</p>
                <Link href="/shop/" onClick={close} className="btn-primary">
                  Explore the shop
                </Link>
              </div>
            ) : (
              <>
                <div className="px-6 pt-5">
                  <FreeDeliveryBar remaining={totals.freeDeliveryRemaining} />
                </div>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  {lines.map((l) => (
                    <CartLineItem key={l.variantId} line={l} onNavigate={close} />
                  ))}
                </ul>
                <div className="space-y-4 border-t border-line bg-bone/50 px-6 py-6">
                  <TotalsTable lines={lines} showDelivery={false} />
                  <p className="text-[11px] text-stone">Delivery is calculated at checkout.</p>
                  <div className="grid grid-cols-2 gap-3">
                    <Link href="/cart/" onClick={close} className="btn-outline">
                      View bag
                    </Link>
                    <Link href="/checkout/" onClick={close} className="btn-primary">
                      Checkout
                    </Link>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
