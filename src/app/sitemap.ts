import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { brands } from "@/data/brands";
import { concerns, audiences } from "@/data/concerns";
import { articles } from "@/data/journal";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/shop/", "/brands/", "/concerns/", "/journal/", "/about/", "/contact/", "/faq/", "/shipping-returns/", "/privacy/", "/terms/",
    ...audiences.map((a) => `/${a.slug}/`),
    ...brands.map((b) => `/brands/${b.slug}/`),
    ...concerns.map((c) => `/concerns/${c.slug}/`),
    ...products.map((p) => `/product/${p.slug}/`),
    ...articles.map((a) => `/journal/${a.slug}/`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "weekly", priority: p === "/" ? 1 : p.startsWith("/product/") ? 0.8 : 0.6 }));
}
