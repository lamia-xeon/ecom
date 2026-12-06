import type { Metadata } from "next";
import { articleImages, croppedImage, croppedSrcSet } from "@/data/images";
import { notFound } from "next/navigation";
import { articles } from "@/data/journal";
import { productMap } from "@/data/products";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  return { title: a.title, description: a.dek, alternates: { canonical: `/journal/${a.slug}/` }, openGraph: { type: "article", title: a.title, description: a.dek } };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <article>
      <header className="grain" style={{ background: a.tone }}>
        <div className="container-lux max-w-4xl pt-10 pb-16 md:pt-16 md:pb-24">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Journal", href: "/journal/" }, { label: a.category }]} />
          <p className="eyebrow !text-ink/60">
            {a.category} · {a.readTime} read
          </p>
          <h1 className="mt-4 text-5xl leading-[0.98] md:text-7xl">{a.title}</h1>
          <p className="mt-6 max-w-2xl font-display text-2xl text-ink/75 italic">{a.dek}</p>
          <time className="mt-8 block font-mono text-xs text-ink/60" dateTime={a.date}>
            {new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
          </time>
        </div>
      </header>
      {articleImages[a.slug] && (
        <div className="container-lux -mt-10 max-w-5xl md:-mt-14">
          <img
            src={croppedImage(articleImages[a.slug], 1400, 700)}
            srcSet={croppedSrcSet(articleImages[a.slug], 1400, 700)}
            sizes="(min-width: 1024px) 1000px, 92vw"
            alt=""
            fetchPriority="high"
            className="aspect-[2/1] w-full rounded-[28px] object-cover shadow-[0_30px_80px_-40px_rgba(36,35,31,0.45)]"
          />
        </div>
      )}
      <div className="container-lux max-w-3xl py-16 md:py-24">
        {a.body.map((b, i) => (
          <div key={i} className="mb-10">
            {b.heading && <h2 className="mb-4 text-3xl">{b.heading}</h2>}
            <p className={i === 0 ? "text-xl leading-relaxed first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8]" : "text-lg leading-relaxed text-ink/80"}>{b.text}</p>
          </div>
        ))}
      </div>
      <section className="container-lux">
        <p className="eyebrow mb-3">Shop the story</p>
        <h2 className="mb-10 text-3xl md:text-4xl">Products mentioned</h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {a.related.map((s) => productMap[s] && <ProductCard key={s} product={productMap[s]} />)}
        </div>
      </section>
    </article>
  );
}
