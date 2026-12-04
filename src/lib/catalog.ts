import { products } from "@/data/products";
import { brandMap } from "@/data/brands";
import { typeName, concernMap } from "@/data/concerns";
import type { CatalogFilters, Product, SortKey } from "./types";

export function searchText(p: Product) {
  const brand = brandMap[p.brand];
  return [
    p.name,
    brand?.name,
    typeName[p.type],
    p.type,
    ...p.audience,
    ...p.concerns.map((c) => concernMap[c]?.name),
    ...p.ingredients,
    p.description,
  ]
    .join(" ")
    .toLowerCase();
}

/** Every whitespace-separated term must appear somewhere in the product's searchable text. */
export function matchesQuery(p: Product, q: string) {
  const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return true;
  const text = searchText(p);
  return terms.every((t) => text.includes(t));
}

const intersects = <T,>(a: T[], b?: T[]) => !b || b.length === 0 || a.some((x) => b.includes(x));

export function filterProducts(list: Product[], f: CatalogFilters) {
  return list.filter(
    (p) =>
      (!f.q || matchesQuery(p, f.q)) &&
      intersects(p.audience, f.audience) &&
      (!f.brands?.length || f.brands.includes(p.brand)) &&
      (!f.types?.length || f.types.includes(p.type)) &&
      intersects(p.skinTypes, f.skinTypes) &&
      intersects(p.concerns, f.concerns) &&
      (f.minPrice == null || p.price >= f.minPrice) &&
      (f.maxPrice == null || p.price <= f.maxPrice) &&
      (!f.inStock || p.stock > 0) &&
      (!f.onSale || (p.compareAt ?? 0) > p.price),
  );
}

export function sortProducts(list: Product[], sort: SortKey) {
  const out = [...list];
  switch (sort) {
    case "price-asc":
      return out.sort((a, b) => a.price - b.price);
    case "price-desc":
      return out.sort((a, b) => b.price - a.price);
    case "newest":
      return out.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    case "rating":
      return out.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    default:
      return out.sort((a, b) => b.popularity - a.popularity);
  }
}

export function relatedProducts(p: Product, n = 4) {
  return products
    .filter((x) => x.slug !== p.slug)
    .map((x) => ({
      x,
      score:
        (x.brand === p.brand ? 2 : 0) +
        (x.type === p.type ? 2 : 0) +
        x.concerns.filter((c) => p.concerns.includes(c)).length +
        x.audience.filter((a) => p.audience.includes(a)).length * 0.5,
    }))
    .sort((a, b) => b.score - a.score || b.x.popularity - a.x.popularity)
    .slice(0, n)
    .map((s) => s.x);
}

export interface Suggestion {
  kind: "product" | "brand" | "category";
  label: string;
  href: string;
  meta?: string;
}

export function suggestions(q: string, limit = 7): Suggestion[] {
  const query = q.trim().toLowerCase();
  if (query.length < 2) return [];
  const out: Suggestion[] = [];
  for (const b of Object.values(brandMap)) {
    if (b.name.toLowerCase().includes(query)) out.push({ kind: "brand", label: b.name, href: `/brands/${b.slug}/`, meta: "Brand" });
  }
  for (const [slug, name] of Object.entries(typeName)) {
    if (name.toLowerCase().includes(query) || slug.includes(query))
      out.push({ kind: "category", label: name, href: `/shop/?type=${slug}`, meta: "Category" });
  }
  for (const p of sortProducts(products.filter((p) => matchesQuery(p, query)), "popular")) {
    out.push({ kind: "product", label: p.name, href: `/product/${p.slug}/`, meta: brandMap[p.brand]?.name });
  }
  return out.slice(0, limit);
}

export const priceBounds = {
  min: Math.min(...products.map((p) => p.price)),
  max: Math.max(...products.map((p) => p.price)),
};
