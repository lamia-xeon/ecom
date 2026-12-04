import { describe, expect, it } from "vitest";
import { computeTotals, validateCoupon, FREE_DELIVERY_THRESHOLD } from "./pricing";

const line = (price: number, qty = 1, compareAt?: number) => ({ price, qty, compareAt });

describe("computeTotals", () => {
  it("adds standard Dhaka delivery below the free threshold", () => {
    const t = computeTotals([line(1000, 2)], null, "standard-dhaka");
    expect(t).toMatchObject({ subtotal: 2000, discount: 0, delivery: 80, total: 2080 });
    expect(t.freeDeliveryRemaining).toBe(FREE_DELIVERY_THRESHOLD - 2000);
  });

  it("makes standard delivery free at the threshold, but not express", () => {
    expect(computeTotals([line(5000)], null, "standard-outside").delivery).toBe(0);
    expect(computeTotals([line(5000)], null, "express").delivery).toBe(250);
  });

  it("applies a percentage coupon", () => {
    const t = computeTotals([line(2000)], "seve10", "standard-dhaka");
    expect(t.discount).toBe(200);
    expect(t.total).toBe(2000 - 200 + 80);
  });

  it("checks the threshold against the discounted subtotal", () => {
    const t = computeTotals([line(5200)], "SEVE10", "standard-dhaka");
    expect(t.delivery).toBe(80); // 5200 - 520 = 4680 < 5000
  });

  it("ignores a fixed coupon below its minimum spend", () => {
    expect(computeTotals([line(2500)], "WELCOME500").discount).toBe(0);
    expect(computeTotals([line(3000)], "WELCOME500").discount).toBe(500);
  });

  it("FREESHIP removes delivery, including express", () => {
    expect(computeTotals([line(500)], "FREESHIP", "express").delivery).toBe(0);
  });

  it("reports sale savings and charges nothing for an empty bag", () => {
    expect(computeTotals([line(900, 2, 1000)], null).savings).toBe(200);
    expect(computeTotals([], null).total).toBe(0);
  });
});

describe("validateCoupon", () => {
  it("rejects unknown codes and explains minimum spend", () => {
    expect(validateCoupon("NOPE", 9999).ok).toBe(false);
    const r = validateCoupon("welcome500", 100);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/3,000/);
  });
});
