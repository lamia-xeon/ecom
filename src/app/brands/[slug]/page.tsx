import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { brands, brandMap } from "@/data/brands";
import { products } from "@/data/products";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CatalogShell } from "@/components/shop/CatalogShell";
import { ProductPhoto } from "@/components/product/ProductPhoto";
import { sortProducts } from "@/lib/catalog";

export const dynamicParams = false;
export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = brandMap[(await params).slug];
  if (!b) return {};
  return { title: b.name, description: `${b.tagline} ${b.description}`, alternates: { canonical: `/brands/${b.slug}/` } };
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const b = brandMap[(await params).slug];
  if (!b) notFound();
  const list = sortProducts(products.filter((p) => p.brand === b.slug), "popular");
  return (
    <>
      <section className="grain relative overflow-hidden" style={{ background: b.color, color: b.ink }}>
        <div className="container-lux grid items-end gap-10 pt-10 pb-14 md:grid-cols-12 md:pt-16 md:pb-20">
          <div className="md:col-span-7">
            <div className="opacity-80">
              <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Brands", href: "/brands/" }, { label: b.name }]} />
            </div>
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase opacity-70">
              {b.origin} · Est. {b.founded}
            </p>
            <h1 className="mt-4 text-6xl leading-[0.92] md:text-8xl">{b.name}</h1>
            <p className="mt-5 font-display text-2xl italic opacity-85">{b.tagline}</p>
            <p className="mt-5 max-w-lg opacity-75">{b.description}</p>
          </div>
          <div className="relative hidden h-[380px] md:col-span-5 md:block">
            {list.slice(0, 3).map((p, i) => (
              <div
                key={p.slug}
                className="absolute top-1/2 left-1/2 h-[78%] w-[46%] overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)] ring-4 ring-white/70"
                style={{ transform: `translate(${-50 + (i - 1) * 52}%, -50%) rotate(${(i - 1) * 7}deg) translateY(${i === 1 ? -14 : 10}px)`, zIndex: i === 1 ? 2 : 1 }}
              >
                <ProductPhoto product={p} width={480} height={600} sizes="20vw" priority />
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="pt-10">
        <CatalogShell base={{ brands: [b.slug] }} hide={["brand"]} />
      </div>
    </>
  );
}
