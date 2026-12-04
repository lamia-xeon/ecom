export type DeliveryMethod = "standard-dhaka" | "standard-outside" | "express";

export const deliveryMethods: { id: DeliveryMethod; label: string; eta: string; fee: number }[] = [
  { id: "standard-dhaka", label: "Inside Dhaka", eta: "1–2 business days", fee: 80 },
  { id: "standard-outside", label: "Outside Dhaka", eta: "3–5 business days", fee: 150 },
  { id: "express", label: "Express (Dhaka only)", eta: "Same day, order before 2pm", fee: 250 },
];

export const FREE_DELIVERY_THRESHOLD = 5000;

export interface Coupon {
  code: string;
  label: string;
  kind: "percent" | "fixed" | "shipping";
  value: number;
  minSubtotal?: number;
}

// Demonstration coupons.
export const coupons: Coupon[] = [
  { code: "SEVE10", label: "10% off your order", kind: "percent", value: 10 },
  { code: "WELCOME500", label: "৳500 off orders over ৳3,000", kind: "fixed", value: 500, minSubtotal: 3000 },
  { code: "FREESHIP", label: "Free delivery", kind: "shipping", value: 0 },
];

export function findCoupon(code: string) {
  return coupons.find((c) => c.code === code.trim().toUpperCase());
}

export type CouponResult = { ok: true; coupon: Coupon } | { ok: false; error: string };

export function validateCoupon(code: string, subtotal: number): CouponResult {
  const coupon = findCoupon(code);
  if (!coupon) return { ok: false, error: "That code isn't valid." };
  if (coupon.minSubtotal && subtotal < coupon.minSubtotal)
    return { ok: false, error: `Spend ৳${coupon.minSubtotal.toLocaleString("en-IN")} or more to use this code.` };
  return { ok: true, coupon };
}

export interface LineLike {
  price: number;
  compareAt?: number;
  qty: number;
}

export interface Totals {
  subtotal: number;
  savings: number;
  discount: number;
  delivery: number;
  total: number;
  freeDeliveryRemaining: number;
}

export function computeTotals(lines: LineLike[], couponCode: string | null, method: DeliveryMethod | null = "standard-dhaka"): Totals {
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const savings = lines.reduce((s, l) => s + Math.max(0, (l.compareAt ?? l.price) - l.price) * l.qty, 0);
  const result = couponCode ? validateCoupon(couponCode, subtotal) : null;
  const coupon = result?.ok ? result.coupon : null;

  let discount = 0;
  if (coupon?.kind === "percent") discount = Math.round((subtotal * coupon.value) / 100);
  if (coupon?.kind === "fixed") discount = Math.min(coupon.value, subtotal);

  const base = deliveryMethods.find((d) => d.id === method)?.fee ?? 0;
  const freeByThreshold = subtotal - discount >= FREE_DELIVERY_THRESHOLD && method !== "express";
  const delivery = lines.length === 0 || coupon?.kind === "shipping" || freeByThreshold ? 0 : base;

  return {
    subtotal,
    savings,
    discount,
    delivery,
    total: Math.max(0, subtotal - discount + delivery),
    freeDeliveryRemaining: Math.max(0, FREE_DELIVERY_THRESHOLD - (subtotal - discount)),
  };
}
