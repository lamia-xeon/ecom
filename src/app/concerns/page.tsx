import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { concerns } from "@/data/concerns";
import { products } from "@/data/products";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ProductPhoto } from "@/components/product/ProductPhoto";
import { sortProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop by skin concern",
  description: "Find products for hydration, blemishes, fine lines, dullness, sensitivity, oil control, dark spots and barrier repair.",
  alternates: { canonical: "/concerns/" },
};

/** Each concern's most popular product that no earlier concern already uses as its cover, so photos don't repeat. */
const covers = (() => {
  const used = new Set<string>();
  return Object.fromEntries(
    concerns.map((c) => {
      const list = sortProducts(products.filter((p) => p.concerns.includes(c.slug)), "popular");
      const pick = list.find((p) => !used.has(p.image ?? p.slug)) ?? list[0];
      used.add(pick.image ?? pick.slug);
      return [c.slug, pick];
    }),
  );
})();

export default function ConcernsPage() {
  return (
    <>
      <PageHeader eyebrow="Skin consult" title={<>Shop by <em className="text-forest">concern.</em></>} crumbs={[{ label: "Home", href: "/" }, { label: "Concerns" }]}>
        Start with what you want to change, and we&apos;ll show you formulas built to do it.
      </PageHeader>
      <div className="container-lux grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {concerns.map((c, i) => {
          const list = sortProducts(products.filter((p) => p.concerns.includes(c.slug)), "popular");
          const cover = covers[c.slug];
          return (
            <Reveal key={c.slug} delay={(i % 4) * 0.06}>
              <Link href={`/concerns/${c.slug}/`} className="group relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-[28px] p-6" style={{ background: c.tone }}>
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs text-ink/60">{String(i + 1).padStart(2, "0")}</span>
                  <ArrowUpRight size={18} className="transition group-hover:rotate-45" />
                </div>
                <div className="absolute inset-x-[20%] top-[12%] h-[50%] overflow-hidden rounded-t-full shadow-[0_24px_50px_-28px_rgba(0,0,0,0.45)] transition-transform duration-700 ease-(--ease-lux) group-hover:-translate-y-2">
                  <ProductPhoto product={cover} width={400} height={500} sizes="(min-width: 1024px) 15vw, 40vw" />
                </div>
                <div>
                  <h2 className="text-3xl">{c.name}</h2>
                  <p className="mt-1 text-sm text-ink/70">{c.blurb}</p>
                  <p className="mt-3 font-mono text-[10px] tracking-widest text-ink/60 uppercase">{list.length} formulas</p>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
