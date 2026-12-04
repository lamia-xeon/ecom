import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { concerns, concernMap } from "@/data/concerns";
import { PageHeader } from "@/components/ui/PageHeader";
import { CatalogShell } from "@/components/shop/CatalogShell";
import type { ConcernSlug } from "@/lib/types";

export const dynamicParams = false;
export function generateStaticParams() {
  return concerns.map((c) => ({ slug: c.slug }));
}

const advice: Record<ConcernSlug, string> = {
  hydration: "Dehydration is a lack of water, not oil, so even oily skin can feel tight. Layer humectants (hyaluronic acid, glycerin) under a moisturiser to hold them in.",
  acne: "Look for salicylic acid to clear pores, niacinamide to calm redness and balance oil, and a non-stripping cleanser. Consistency beats intensity.",
  ageing: "Retinoids remain the best-studied ingredient for fine lines; peptides and bakuchiol are gentler alternatives. Daily SPF prevents most visible ageing.",
  brightening: "Vitamin C, gentle acids and niacinamide restore radiance. Exfoliate no more than two or three times a week.",
  sensitivity: "Fewer ingredients, no fragrance, and barrier-supporting actives such as centella, oat and panthenol. Patch-test anything new.",
  "oil-control": "Over-cleansing can make oiliness worse. Use a gentle gel cleanser, niacinamide and lightweight gel textures.",
  pigmentation: "Tranexamic acid, vitamin C and arbutin fade marks over 6–12 weeks, but only with daily, generous sunscreen.",
  barrier: "Ceramides, cholesterol and fatty acids rebuild the skin's mortar. Pause strong actives until skin feels comfortable again.",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = concernMap[(await params).slug];
  if (!c) return {};
  return { title: `Skincare for ${c.name.toLowerCase()}`, description: `${c.blurb} ${advice[c.slug]}`, alternates: { canonical: `/concerns/${c.slug}/` } };
}

export default async function ConcernPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = concernMap[(await params).slug];
  if (!c) notFound();
  return (
    <>
      <PageHeader eyebrow="Shop by concern" title={c.name} crumbs={[{ label: "Home", href: "/" }, { label: "Concerns", href: "/concerns/" }, { label: c.name }]}>
        {c.blurb}
      </PageHeader>
      <div className="container-lux mb-12 grid gap-6 md:grid-cols-12">
        <aside className="rounded-[24px] p-7 md:col-span-8" style={{ background: c.tone }}>
          <p className="eyebrow mb-3 !text-ink/60">Our advice</p>
          <p className="font-display text-xl leading-snug md:text-2xl">{advice[c.slug]}</p>
        </aside>
        <div className="flex flex-wrap content-start gap-2 md:col-span-4">
          <p className="eyebrow mb-1 w-full">Other concerns</p>
          {concerns
            .filter((x) => x.slug !== c.slug)
            .map((x) => (
              <Link key={x.slug} href={`/concerns/${x.slug}/`} className="chip">
                {x.name}
              </Link>
            ))}
        </div>
      </div>
      <CatalogShell base={{ concerns: [c.slug] }} hide={["concern"]} />
    </>
  );
}
