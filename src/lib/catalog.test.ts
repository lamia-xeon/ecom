import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { brands } from "@/data/brands";
import { filterProducts, sortProducts, relatedProducts, suggestions, matchesQuery } from "./catalog";

describe("catalogue data", () => {
  it("meets the initial release scope", () => {
    expect(brands.length).toBeGreaterThanOrEqual(8);
    expect(products.length).toBeGreaterThanOrEqual(40);
    expect(products.length).toBeLessThanOrEqual(60);
  });
  it("has unique slugs and variant ids, and every product has a known brand", () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    const ids = products.flatMap((p) => p.variants.map((v) => v.id));
    expect(new Set(ids).size).toBe(ids.length);
    const brandSlugs = new Set(brands.map((b) => b.slug));
    products.forEach((p) => expect(brandSlugs.has(p.brand)).toBe(true));
  });
});

describe("filterProducts", () => {
  it("filters by audience, brand and type", () => {
    const kids = filterProducts(products, { audience: ["kids"] });
    expect(kids.length).toBeGreaterThan(0);
    expect(kids.every((p) => p.audience.includes("kids"))).toBe(true);
    const r = filterProducts(products, { brands: ["lumen-theory"], types: ["serum"] });
    expect(r.every((p) => p.brand === "lumen-theory" && p.type === "serum")).toBe(true);
  });
  it("filters by price range, stock and sale", () => {
    const r = filterProducts(products, { minPrice: 1000, maxPrice: 2000, inStock: true });
    expect(r.every((p) => p.price >= 1000 && p.price <= 2000 && p.stock > 0)).toBe(true);
    expect(filterProducts(products, { onSale: true }).every((p) => (p.compareAt ?? 0) > p.price)).toBe(true);
  });
  it("matches every search term across name, brand and ingredients", () => {
    expect(matchesQuery(products.find((p) => p.slug === "vitamin-c-15-serum")!, "lumen ferulic")).toBe(true);
    expect(filterProducts(products, { q: "zzzz-nothing" })).toHaveLength(0);
  });
});

describe("sorting & related", () => {
  it("sorts by price both ways", () => {
    const asc = sortProducts(products, "price-asc").map((p) => p.price);
    expect(asc).toEqual([...asc].sort((a, b) => a - b));
    const desc = sortProducts(products, "price-desc").map((p) => p.price);
    expect(desc).toEqual([...desc].sort((a, b) => b - a));
  });
  it("never recommends the product itself", () => {
    const p = products[0];
    const rel = relatedProducts(p, 4);
    expect(rel).toHaveLength(4);
    expect(rel.some((r) => r.slug === p.slug)).toBe(false);
  });
  it("suggests brands and categories", () => {
    expect(suggestions("kumo").some((s) => s.kind === "brand")).toBe(true);
    expect(suggestions("serum").some((s) => s.kind === "category")).toBe(true);
    expect(suggestions("a")).toHaveLength(0);
  });
});
