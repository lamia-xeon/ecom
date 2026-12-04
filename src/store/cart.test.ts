import { beforeEach, describe, expect, it } from "vitest";
import { useCart, resolveLines, MAX_QTY } from "./cart";
import { products } from "@/data/products";

const p = products[0];
const v = p.variants[0].id;

describe("cart store", () => {
  beforeEach(() => useCart.getState().clear());

  it("merges repeated adds of the same variant and caps quantity", () => {
    useCart.getState().add(p.slug, v, 3);
    useCart.getState().add(p.slug, v, 20);
    expect(useCart.getState().lines).toEqual([{ slug: p.slug, variantId: v, qty: MAX_QTY }]);
  });

  it("removes a line when quantity drops to zero", () => {
    useCart.getState().add(p.slug, v);
    useCart.getState().setQty(v, 0);
    expect(useCart.getState().lines).toHaveLength(0);
  });

  it("drops lines that no longer exist in the catalogue", () => {
    expect(resolveLines([{ slug: "gone", variantId: "gone-1", qty: 1 }])).toHaveLength(0);
    expect(resolveLines([{ slug: p.slug, variantId: v, qty: 2 }])[0].price).toBe(p.variants[0].price);
  });

  it("persists to localStorage", () => {
    useCart.getState().add(p.slug, v);
    expect(localStorage.getItem("seve-cart")).toContain(p.slug);
  });
});
