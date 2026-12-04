import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { productMap } from "@/data/products";
import { ProductVisual } from "@/components/product/ProductVisual";

export const metadata: Metadata = { title: "About the atelier", description: "Why Sève exists, and how we choose every brand and formula we carry.", alternates: { canonical: "/about/" } };

const principles = [
  { n: "01", t: "Fewer, better", d: "We'd rather carry fifty products we believe in than five hundred we don't. Every formula is tested by our team before it reaches the shelf." },
  { n: "02", t: "Made for our climate", d: "Humidity, heat and hard water change how skincare behaves. We review textures and actives for South Asian conditions." },
  { n: "03", t: "Transparent by default", d: "Percentages where they matter, full ingredient lists, and honest notes about who a product isn't for." },
  { n: "04", t: "For the whole family", d: "From a newborn's first lotion to a five-minute grooming routine, care that everyone at home can share." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About Sève" title={<>An atelier for <em className="text-forest">considered</em> skincare.</>} crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}>
        Sève began with a simple frustration: too many products, too little honesty about what they do. We set out to build the store we wanted to shop.
      </PageHeader>
      <section className="container-lux grid items-center gap-10 py-10 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-sage-light">
          <div className="absolute inset-[10%] flex items-end">
            {["moss-barrier-cream", "sap-renewal-serum", "vetiver-body-lotion"].map((s, i) => (
              <div key={s} className="h-full flex-1" style={{ marginLeft: i ? "-14%" : 0, transform: `translateY(${i === 1 ? -24 : 0}px)` }}>
                <ProductVisual product={productMap[s]} backdrop={false} />
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-ink/80 md:pl-10">
          <p className="font-display text-3xl leading-snug text-ink">“Sève” is French for sap: the life that rises through a plant. It&apos;s what we look for in every formula we carry.</p>
          <p>Founded in Dhaka in 2019, we work directly with ten independent brands from seven countries, alongside our own house label, Atelier Sève.</p>
          <p>Our small team includes a formulation chemist and a dermatology nurse who review each product for efficacy, ingredient quality and suitability for our climate.</p>
          <Link href="/brands/" className="btn-outline">
            Meet the brands
          </Link>
        </div>
      </section>
      <section className="container-lux py-20 md:py-28">
        <p className="eyebrow mb-4">Our principles</p>
        <div className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line md:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.06} className="bg-ivory p-8 md:p-12">
              <p className="font-mono text-xs text-stone">{p.n}</p>
              <h2 className="mt-6 text-3xl md:text-4xl">{p.t}</h2>
              <p className="mt-3 text-stone">{p.d}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
