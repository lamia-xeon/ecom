import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { products, productMap } from "@/data/products";
import { brandMap } from "@/data/brands";
import { concernMap, typeName, skinTypes } from "@/data/concerns";
import { relatedProducts } from "@/lib/catalog";
import { site } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Rating } from "@/components/ui/Rating";
import { Gallery } from "@/components/product/Gallery";
import { PurchasePanel } from "@/components/product/PurchasePanel";
import { DetailsAccordion } from "@/components/product/DetailsAccordion";
import { ProductCard } from "@/components/product/ProductCard";
import { RecentlyViewed } from "@/components/home/RecentlyViewed";

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = productMap[(await params).slug];
  if (!p) return {};
  const brand = brandMap[p.brand];
  return {
    title: `${p.name} by ${brand.name}`,
    description: p.description,
    alternates: { canonical: `/product/${p.slug}/` },
    openGraph: { title: `${p.name} | ${brand.name}`, description: p.description, type: "website" },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = productMap[(await params).slug];
  if (!p) notFound();
  const brand = brandMap[p.brand];
  const related = relatedProducts(p, 4);
  const dist = [5, 4, 3, 2, 1].map((star) => ({ star, n: p.reviews.filter((r) => r.rating === star).length }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    brand: { "@type": "Brand", name: brand.name },
    sku: p.id,
    category: typeName[p.type],
    aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviewCount },
    offers: p.variants.map((v) => ({
      "@type": "Offer",
      sku: v.id,
      name: v.label,
      price: v.price,
      priceCurrency: "BDT",
      availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${site.url}/product/${p.slug}/`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container-lux pt-8 md:pt-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: brand.name, href: `/brands/${brand.slug}/` }, { label: typeName[p.type], href: `/shop/?type=${p.type}` }, { label: p.name }]} />
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-28">
              <Gallery product={p} />
            </div>
          </div>
          <div className="lg:col-span-5">
            <Link href={`/brands/${brand.slug}/`} className="eyebrow hover:text-ink">
              {brand.name}
            </Link>
            <h1 className="mt-3 text-4xl leading-[1.02] md:text-6xl">{p.name}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <Rating value={p.rating} count={p.reviewCount} size={14} />
              <a href="#reviews" className="text-xs text-stone underline underline-offset-4 hover:text-ink">
                Read reviews
              </a>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-ink/80">{p.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.concerns.map((c) => (
                <Link key={c} href={`/concerns/${c}/`} className="chip">
                  {concernMap[c].name}
                </Link>
              ))}
            </div>
            <div className="mt-8 border-t border-line pt-8">
              <PurchasePanel product={p} />
            </div>
            <div className="mt-10">
              <DetailsAccordion
                items={[
                  {
                    title: "Key benefits",
                    content: (
                      <ul className="space-y-2">
                        {p.benefits.map((b) => (
                          <li key={b} className="flex gap-3">
                            <span className="mt-2 h-1 w-3 shrink-0 bg-forest" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    ),
                  },
                  {
                    title: "Key ingredients",
                    content: (
                      <div className="flex flex-wrap gap-2">
                        {p.ingredients.map((i) => (
                          <span key={i} className="rounded-full bg-bone px-3 py-1.5 text-ink">
                            {i}
                          </span>
                        ))}
                        <p className="mt-3 w-full text-xs">Full INCI list printed on packaging. Demonstration data.</p>
                      </div>
                    ),
                  },
                  { title: "How to use", content: <p>{p.usage}</p> },
                  {
                    title: "Suitable for",
                    content: (
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {skinTypes.map((s) => (
                            <span key={s.slug} className={`rounded-full border px-3 py-1 ${p.skinTypes.includes(s.slug) ? "border-forest bg-sage-light text-forest" : "border-line line-through opacity-50"}`}>
                              {s.name}
                            </span>
                          ))}
                        </div>
                        <p>
                          For {p.audience.map((a) => a[0].toUpperCase() + a.slice(1)).join(", ")}.
                        </p>
                      </div>
                    ),
                  },
                ]}
              />
            </div>
          </div>
        </div>

        <section id="reviews" className="mt-24 scroll-mt-28 border-t border-line pt-16">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-3">Reviews</p>
              <p className="font-display text-7xl">{p.rating.toFixed(1)}</p>
              <Rating value={p.rating} size={16} className="mt-2" />
              <p className="mt-2 text-sm text-stone">Based on {p.reviewCount} reviews</p>
              <div className="mt-6 space-y-1.5">
                {dist.map((d) => (
                  <div key={d.star} className="flex items-center gap-3 text-xs">
                    <span className="w-3">{d.star}</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                      <div className="h-full bg-ink" style={{ width: `${(d.n / p.reviews.length) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-xs text-stone">Sample reviews for demonstration.</p>
            </div>
            <ul className="divide-y divide-line lg:col-span-8">
              {p.reviews.map((r, i) => (
                <li key={i} className="py-6 first:pt-0">
                  <div className="flex items-center justify-between">
                    <Rating value={r.rating} />
                    <time className="text-xs text-stone" dateTime={r.date}>
                      {new Date(r.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </time>
                  </div>
                  <p className="mt-3 font-display text-xl">{r.title}</p>
                  <p className="mt-2 text-stone">{r.body}</p>
                  <p className="mt-3 text-xs font-medium">
                    {r.author} <span className="font-normal text-stone">· Verified buyer</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <section className="container-lux mt-24">
        <p className="eyebrow mb-3">Pairs well with</p>
        <h2 className="mb-10 text-3xl md:text-5xl">You may also like</h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {related.map((r) => (
            <ProductCard key={r.slug} product={r} />
          ))}
        </div>
      </section>
      <RecentlyViewed exclude={p.slug} />
    </>
  );
}
