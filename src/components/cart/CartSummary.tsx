"use client";
import { useState } from "react";
import { Tag, X } from "lucide-react";
import { useCart, resolveLines, type ResolvedLine } from "@/store/cart";
import { computeTotals, validateCoupon, findCoupon, FREE_DELIVERY_THRESHOLD, type DeliveryMethod } from "@/lib/pricing";
import { formatPrice } from "@/lib/format";

export function FreeDeliveryBar({ remaining }: { remaining: number }) {
  const pct = Math.min(100, ((FREE_DELIVERY_THRESHOLD - remaining) / FREE_DELIVERY_THRESHOLD) * 100);
  return (
    <div>
      <p className="text-xs text-stone">
        {remaining > 0 ? (
          <>
            Add <span className="font-medium text-ink">{formatPrice(remaining)}</span> more for free standard delivery.
          </>
        ) : (
          <span className="text-forest">You&apos;ve unlocked free standard delivery.</span>
        )}
      </p>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label="Progress to free delivery">
        <div className="h-full rounded-full bg-forest transition-[width] duration-700 ease-(--ease-lux)" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function CouponField() {
  const { lines, coupon, setCoupon } = useCart();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (coupon) {
    const c = findCoupon(coupon);
    return (
      <div className="flex items-center justify-between rounded-xl bg-sage-light px-4 py-3 text-sm">
        <span className="flex items-center gap-2">
          <Tag size={14} /> <span className="font-mono tracking-wider">{coupon}</span>
          <span className="text-stone">· {c?.label}</span>
        </span>
        <button onClick={() => setCoupon(null)} aria-label="Remove coupon" className="rounded-full p-1 hover:bg-white/60">
          <X size={14} />
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const subtotal = resolveLines(lines).reduce((s, l) => s + l.price * l.qty, 0);
        const r = validateCoupon(code, subtotal);
        if (!r.ok) return setError(r.error);
        setError(null);
        setCoupon(r.coupon.code);
        setCode("");
      }}
    >
      <div className="flex gap-2">
        <label htmlFor="coupon" className="sr-only">
          Coupon code
        </label>
        <input id="coupon" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon code" className="field py-2.5 font-mono uppercase" aria-invalid={!!error} />
        <button type="submit" className="btn-outline px-5 py-2.5" disabled={!code.trim()}>
          Apply
        </button>
      </div>
      {error && (
        <p className="mt-2 text-xs text-clay" role="alert">
          {error}
        </p>
      )}
      <p className="mt-2 text-[11px] text-stone">Demo codes: SEVE10, WELCOME500, FREESHIP.</p>
    </form>
  );
}

export function TotalsTable({ lines, method, showDelivery = true }: { lines: ResolvedLine[]; method?: DeliveryMethod | null; showDelivery?: boolean }) {
  const coupon = useCart((s) => s.coupon);
  const t = computeTotals(lines, coupon, method ?? "standard-dhaka");
  return (
    <dl className="space-y-2.5 text-sm">
      <Row label="Subtotal" value={formatPrice(t.subtotal)} />
      {t.savings > 0 && <Row label="Sale savings included" value={formatPrice(t.savings)} muted />}
      {t.discount > 0 && <Row label={`Coupon (${coupon})`} value={`−${formatPrice(t.discount)}`} accent />}
      {showDelivery && <Row label={method ? "Delivery" : "Estimated delivery"} value={t.delivery === 0 ? "Free" : formatPrice(t.delivery)} />}
      <div className="flex items-baseline justify-between border-t border-line pt-3">
        <dt className="font-medium">Total</dt>
        <dd className="font-display text-2xl tabular-nums" data-testid="order-total">
          {formatPrice(showDelivery ? t.total : t.total - t.delivery)}
        </dd>
      </div>
    </dl>
  );
}

function Row({ label, value, muted, accent }: { label: string; value: string; muted?: boolean; accent?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className={muted ? "text-stone" : ""}>{label}</dt>
      <dd className={`tabular-nums ${accent ? "text-forest" : muted ? "text-stone" : ""}`}>{value}</dd>
    </div>
  );
}
