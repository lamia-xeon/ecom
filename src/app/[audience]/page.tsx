import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { audiences, productTypes } from "@/data/concerns";
import { products } from "@/data/products";
import { PageHeader } from "@/components/ui/PageHeader";
import { CatalogShell } from "@/components/shop/CatalogShell";
import type { Audience } from "@/lib/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return audiences.map((a) => ({ audience: a.slug }));
}

const copy: Record<Audience, { title: React.ReactNode; text: string }> = {
  women: { title: <>For <em className="text-forest">her</em> ritual.</>, text: "Serums, creams and cleansers chosen for results you can see and textures you'll look forward to." },
  men: { title: <>Grooming, <em className="text-forest">simplified.</em></>, text: "Fast, effective care: face washes, shaving, matte moisturisers and body care." },
  kids: { title: <>Gentle for <em className="text-forest">little</em> skin.</>, text: "Fragrance-free, tear-free and paediatrician-reviewed essentials from birth upwards." },
};

export async function generateMetadata({ params }: { params: Promise<{ audience: string }> }): Promise<Metadata> {
  const { audience } = await params;
  const a = audiences.find((x) => x.slug === audience);
  if (!a) return {};
  const label = { women: "Women's", men: "Men's", kids: "Kids'" }[a.slug];
  return { title: `${label} skincare`, description: copy[a.slug].text, alternates: { canonical: `/${a.slug}/` } };
}

export default async function AudiencePage({ params }: { params: Promise<{ audience: string }> }) {
  const { audience } = await params;
  const a = audiences.find((x) => x.slug === audience);
  if (!a) notFound();
  const list = products.filter((p) => p.audience.includes(a.slug));
  const types = productTypes.filter((t) => list.some((p) => p.type === t.slug));
  return (
    <>
      <PageHeader eyebrow={`${a.name} · ${list.length} products`} title={copy[a.slug].title} crumbs={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop/" }, { label: a.name }]}>
        {copy[a.slug].text}
      </PageHeader>
      <div className="container-lux -mt-4 mb-10 flex gap-2 overflow-x-auto pb-2">
        {types.map((t) => (
          <Link key={t.slug} href={`/${a.slug}/?type=${t.slug}`} className="chip whitespace-nowrap">
            {t.name}
          </Link>
        ))}
      </div>
      <CatalogShell base={{ audience: [a.slug] }} hide={["audience"]} />
    </>
  );
}
