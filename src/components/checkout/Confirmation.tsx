"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { useOrder } from "@/store/order";
import { useMounted } from "@/lib/hooks";
import { resolveLines } from "@/store/cart";
import { formatPrice } from "@/lib/format";
import { ProductVisual } from "@/components/product/ProductVisual";

export function Confirmation() {
  const mounted = useMounted();
  const order = useOrder((s) => s.last);
  if (!mounted) return <div className="container-lux h-[50vh]" aria-busy />;
  if (!order)
    return (
      <div className="container-lux py-24 text-center">
        <h1 className="text-4xl">No recent order</h1>
        <p className="mt-3 text-stone">Once you place an order, its confirmation will appear here.</p>
        <Link href="/shop/" className="btn-primary mt-8">
          Go to shop
        </Link>
      </div>
    );
  const lines = resolveLines(order.lines);
  const t = order.totals;
  return (
    <div className="container-lux max-w-4xl py-12 md:py-20">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }} className="grid h-16 w-16 place-items-center rounded-full bg-forest text-ivory">
        <Check size={28} />
      </motion.div>
      <p className="eyebrow mt-8">Order {order.id}</p>
      <h1 className="mt-3 text-5xl leading-[1] md:text-7xl">
        Thank you, <em className="text-forest">{order.name.split(" ")[0]}.</em>
      </h1>
      <p className="mt-5 max-w-xl text-lg text-stone">
        Your order is confirmed. We&apos;ve sent a summary to {order.email} and will text {order.phone} when it&apos;s on its way.
      </p>
      <p className="mt-2 text-xs text-stone">Demonstration order: no payment was taken and no email was sent.</p>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <dl className="space-y-4 rounded-[24px] border border-line p-6 text-sm">
          <div>
            <dt className="eyebrow mb-1">Delivering to</dt>
            <dd>
              {order.address}
              <br />
              {order.city}
            </dd>
          </div>
          <div>
            <dt className="eyebrow mb-1">Delivery</dt>
            <dd>{order.delivery}</dd>
          </div>
          <div>
            <dt className="eyebrow mb-1">Payment</dt>
            <dd>{order.payment}</dd>
          </div>
        </dl>
        <div className="rounded-[24px] bg-bone/60 p-6">
          <ul className="divide-y divide-line">
            {lines.map((l) => (
              <li key={l.variantId} className="flex items-center gap-3 py-3">
                <div className="h-14 w-12 shrink-0 overflow-hidden rounded-lg">
                  <ProductVisual product={l.product} />
                </div>
                <div className="min-w-0 flex-1 text-sm">
                  <p className="truncate font-medium">{l.product.name}</p>
                  <p className="text-xs text-stone">
                    {l.variant.label} × {l.qty}
                  </p>
                </div>
                <p className="text-sm tabular-nums">{formatPrice(l.price * l.qty)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(t.subtotal)}</dd></div>
            {t.discount > 0 && <div className="flex justify-between text-forest"><dt>Discount</dt><dd>−{formatPrice(t.discount)}</dd></div>}
            <div className="flex justify-between"><dt>Delivery</dt><dd>{t.delivery ? formatPrice(t.delivery) : "Free"}</dd></div>
            <div className="flex justify-between pt-2 font-display text-xl"><dt>Total</dt><dd>{formatPrice(t.total)}</dd></div>
          </dl>
        </div>
      </div>
      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/shop/" className="btn-primary">
          Continue shopping
        </Link>
        <Link href="/journal/" className="btn-outline">
          Read the journal
        </Link>
      </div>
    </div>
  );
}
