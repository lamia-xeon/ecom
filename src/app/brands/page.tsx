import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { brands } from "@/data/brands";
import { products } from "@/data/products";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ProductPhoto } from "@/components/product/ProductPhoto";

export const metadata: Metadata = {
  title: "Brand directory",
  description: "Ten independent skincare houses from Bangladesh, Denmark, Japan, Korea, France and beyond.",
  alternates: { canonical: "/brands/" },
};

export default function BrandsPage() {
  const sorted = [...brands].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <PageHeader eyebrow={`${brands.length} houses`} title={<>The <em className="text-forest">brands.</em></>} crumbs={[{ label: "Home", href: "/" }, { label: "Brands" }]}>
        Independent makers, each chosen for one thing they do better than anyone else.
      </PageHeader>
      <div className="container-lux">
        <nav aria-label="Brands A–Z" className="mb-12 flex flex-wrap gap-2">
          {sorted.map((b) => (
            <a key={b.slug} href={`#${b.slug}`} className="chip">
              {b.name}
            </a>
          ))}
        </nav>
        <div className="grid gap-5 md:grid-cols-2">
          {sorted.map((b, i) => {
            const list = products.filter((p) => p.brand === b.slug);
            return (
              <Reveal key={b.slug} delay={(i % 2) * 0.08}>
                <Link id={b.slug} href={`/brands/${b.slug}/`} className="group relative flex min-h-[340px] scroll-mt-32 flex-col justify-between overflow-hidden rounded-[28px] p-8 md:p-10" style={{ background: b.color, color: b.ink }}>
                  <div className="relative z-10 sm:max-w-[54%]">
                    <p className="font-mono text-[10px] tracking-[0.22em] uppercase opacity-70">
                      {b.origin} · Est. {b.founded}
                    </p>
                    <h2 className="mt-3 text-4xl leading-none md:text-5xl">{b.name}</h2>
                    <p className="mt-3 text-sm italic opacity-80">{b.tagline}</p>
                    <p className="mt-4 text-sm opacity-75">{b.description}</p>
                  </div>
                  <div className="relative z-10 flex items-center gap-2 text-sm font-medium">
                    {list.length} products <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <div className="pointer-events-none absolute top-1/2 right-[4%] z-0 hidden h-[58%] w-[27%] -translate-y-1/2 sm:block">
                    {list.slice(0, 2).map((p, k) => (
                      <div
                        key={p.slug}
                        className="absolute inset-0 overflow-hidden rounded-2xl shadow-[0_24px_50px_-24px_rgba(0,0,0,0.5)] ring-4 ring-white/70 transition-transform duration-700 ease-(--ease-lux)"
                        style={{ transform: k ? "translate(-24%, 8%) rotate(-7deg)" : "rotate(5deg)", zIndex: k ? 0 : 1, transitionDelay: `${k * 80}ms` }}
                      >
                        <ProductPhoto product={p} width={400} height={500} sizes="(min-width: 768px) 15vw, 30vw" />
                      </div>
                    ))}
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </>
  );
}
