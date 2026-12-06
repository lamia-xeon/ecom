import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Leaf, RotateCcw, Truck } from "lucide-react";
import { audiences, concerns } from "@/data/concerns";
import { brands } from "@/data/brands";
import { products } from "@/data/products";
import { articles } from "@/data/journal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Newsletter } from "@/components/layout/Newsletter";
import { articleImages, croppedImage, croppedSrcSet, homeImages } from "@/data/images";

export function ShopByAudience() {
  return (
    <section className="container-lux py-20 md:py-32">
      <SectionHeading eyebrow="01 — Shop by audience" title={<>Care, made for <em className="text-forest">everyone</em> at home.</>} />
      <div className="grid gap-4 md:grid-cols-3 md:gap-5">
        {audiences.map((a, i) => {
          const count = products.filter((x) => x.audience.includes(a.slug)).length;
          return (
            <Reveal key={a.slug} delay={i * 0.1} className={i === 1 ? "md:mt-16" : ""}>
              <Link href={`/${a.slug}/`} className="group relative block aspect-[3/4] overflow-hidden rounded-[28px]" style={{ background: a.tone }}>
                <img
                  src={croppedImage(homeImages.audience[a.slug], 720, 960)}
                  srcSet={`${croppedImage(homeImages.audience[a.slug], 480, 640)} 480w, ${croppedImage(homeImages.audience[a.slug], 720, 960)} 720w, ${croppedImage(homeImages.audience[a.slug], 1080, 1440)} 1080w`}
                  sizes="(min-width: 768px) 32vw, 92vw"
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-(--ease-lux) group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 h-[55%]" style={{ background: `linear-gradient(to top, ${a.tone} 18%, ${a.tone}cc 45%, transparent)` }} />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-7">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-ink/60 uppercase">{count} products</p>
                    <h3 className="mt-1 text-4xl md:text-5xl">{a.name}</h3>
                    <p className="mt-2 max-w-[16rem] text-sm text-ink/70">{a.line}</p>
                  </div>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-ivory transition group-hover:rotate-45">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function FeaturedBrands() {
  const featured = brands.filter((b) => b.featured);
  return (
    <section className="border-y border-line bg-bone/50 py-20 md:py-28">
      <div className="container-lux">
        <SectionHeading eyebrow="02 — The houses" title={<>Independent brands, <em className="text-forest">chosen slowly.</em></>} href="/brands/" cta="All brands">
          Every brand on Sève is reviewed for formulation quality, transparency and how it performs in a South Asian climate.
        </SectionHeading>
      </div>
      <div className="overflow-hidden py-4" aria-hidden>
        <div className="animate-marquee flex w-max gap-14 whitespace-nowrap">
          {[...brands, ...brands].map((b, i) => (
            <span key={i} className="font-display text-5xl text-ink/80 italic md:text-7xl">
              {b.name} <span className="mx-6 text-clay not-italic">✦</span>
            </span>
          ))}
        </div>
      </div>
      <div className="container-lux mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {featured.map((b, i) => (
          <Reveal key={b.slug} delay={i * 0.05}>
            <Link href={`/brands/${b.slug}/`} className="group flex aspect-square flex-col justify-between rounded-3xl p-5 transition hover:-translate-y-1" style={{ background: b.color, color: b.ink }}>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-70">{b.origin.split(",").pop()}</span>
              <span>
                <span className="block font-display text-2xl leading-tight">{b.name}</span>
                <span className="mt-1 block text-xs opacity-75">{b.tagline}</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ShopByConcern() {
  return (
    <section className="container-lux py-20 md:py-32">
      <SectionHeading eyebrow="05 — Shop by concern" title={<>Start with what your skin <em className="text-forest">is telling you.</em></>} href="/concerns/" cta="All concerns" />
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-line bg-line md:grid-cols-4">
        {concerns.map((c, i) => {
          const n = products.filter((p) => p.concerns.includes(c.slug)).length;
          return (
            <Link key={c.slug} href={`/concerns/${c.slug}/`} className="group relative flex aspect-square flex-col justify-between bg-ivory p-5 transition-colors duration-500 hover:bg-[var(--tone)] md:aspect-[5/4] md:p-7" style={{ ["--tone" as string]: c.tone }}>
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-stone">{String(i + 1).padStart(2, "0")}</span>
                <ArrowUpRight size={18} className="opacity-0 transition group-hover:opacity-100" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl">{c.name}</h3>
                <p className="mt-1 text-sm text-stone">{c.blurb}</p>
                <p className="mt-3 font-mono text-[10px] tracking-widest text-stone uppercase">{n} formulas</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

const collections = [
  { title: "The Monsoon Edit", text: "Weightless hydration and matte SPF for humid days.", href: "/shop/?concern=oil-control&concern=hydration", slugs: ["tide-pool-gel-moisturizer", "gel-spf-50-shield", "polar-hydra-essence"], tone: "#2f4a3a", ink: "#f6f2ea", image: homeImages.collections.monsoon, flip: false },
  { title: "Five-Minute Grooming", text: "Wash, shave, moisturise. Done.", href: "/men/", slugs: ["iron-fern-face-wash", "cedar-smoke-shave-cream", "matte-daily-moisturizer"], tone: "#d9cdb8", ink: "#24231f", image: homeImages.collections.grooming, flip: false },
  { title: "Little Skin Essentials", text: "Fragrance-free care, paediatrician reviewed.", href: "/kids/", slugs: ["little-cloud-baby-wash", "soft-leaf-baby-lotion", "nappy-rescue-balm"], tone: "#dfe4d6", ink: "#24231f", image: homeImages.collections.littleSkin, flip: true },
];

export function Collections() {
  return (
    <section className="container-lux py-20 md:py-28">
      <SectionHeading eyebrow="06 — Collections" title={<>Edits for the <em className="text-forest">way you live.</em></>} />
      <div className="grid gap-5 lg:grid-cols-12">
        {collections.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.1} className={i === 0 ? "lg:col-span-7 lg:row-span-2" : "lg:col-span-5"}>
            <Link href={c.href} className="group relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-[28px] p-7 md:p-10" style={{ background: c.tone, color: c.ink }}>
              <div className="relative z-10 max-w-xs">
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase opacity-70">Collection · {c.slugs.length} pieces</p>
                <h3 className={i === 0 ? "mt-3 text-5xl leading-none md:text-6xl" : "mt-3 text-3xl md:text-4xl"}>{c.title}</h3>
                <p className="mt-3 text-sm opacity-80">{c.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
                  Shop collection <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
              <img
                src={croppedImage(c.image, i === 0 ? 1100 : 800, i === 0 ? 1000 : 520)}
                srcSet={croppedSrcSet(c.image, i === 0 ? 1100 : 800, i === 0 ? 1000 : 520)}
                sizes={i === 0 ? "(min-width: 1024px) 58vw, 92vw" : "(min-width: 1024px) 42vw, 92vw"}
                alt=""
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-(--ease-lux) ${c.flip ? "-scale-x-100 group-hover:-scale-x-[1.04] group-hover:scale-y-[1.04]" : "group-hover:scale-[1.04]"}`}
              />
              <div className="absolute inset-0" style={{ background: `linear-gradient(105deg, ${c.tone} 22%, ${c.tone}d9 42%, ${c.tone}00 78%)` }} />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Journal() {
  return (
    <section className="container-lux py-20 md:py-28">
      <SectionHeading eyebrow="07 — The journal" title={<>Skin, <em className="text-forest">explained.</em></>} href="/journal/" cta="Read the journal" />
      <div className="grid gap-8 md:grid-cols-3">
        {articles.map((a, i) => (
          <Reveal key={a.slug} delay={i * 0.1}>
            <Link href={`/journal/${a.slug}/`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]" style={{ background: a.tone }}>
                <img
                  src={croppedImage(articleImages[a.slug], 720, 540)}
                  srcSet={croppedSrcSet(articleImages[a.slug], 720, 540)}
                  sizes="(min-width: 768px) 32vw, 92vw"
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-(--ease-lux) group-hover:scale-[1.04]"
                />
                <span className="absolute top-5 left-5 rounded-full bg-ivory/80 px-3 py-1 font-mono text-[10px] tracking-widest uppercase backdrop-blur">{a.category}</span>
                <span className="absolute bottom-4 left-5 font-display text-7xl text-white/85 italic drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-5 font-mono text-[10px] tracking-widest text-stone uppercase">
                {a.readTime} read · {new Date(a.date).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
              </p>
              <h3 className="mt-2 text-2xl leading-tight group-hover:underline">{a.title}</h3>
              <p className="mt-2 text-sm text-stone">{a.dek}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Trust() {
  const items = [
    { icon: BadgeCheck, title: "100% authentic", text: "Sourced directly from brands or their authorised distributors." },
    { icon: Truck, title: "Nationwide delivery", text: "1–2 days in Dhaka, 3–5 days across Bangladesh. Free over ৳5,000." },
    { icon: RotateCcw, title: "7-day returns", text: "Unopened products can be returned within seven days." },
    { icon: Leaf, title: "Considered formulas", text: "Every product is reviewed for ingredient quality and transparency." },
  ];
  return (
    <section className="container-lux">
      <div className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="bg-ivory p-7 md:p-9">
            <Icon size={26} strokeWidth={1.2} className="text-forest" />
            <h3 className="mt-6 text-xl">{title}</h3>
            <p className="mt-2 text-sm text-stone">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function NewsletterBand() {
  return (
    <section className="container-lux pt-20 md:pt-28">
      <div className="grain relative overflow-hidden rounded-[32px] bg-sage-light px-7 py-14 md:px-16 md:py-20">
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full border border-forest/15" />
        <div className="absolute -top-10 -right-10 h-52 w-52 rounded-full border border-forest/15" />
        <div className="relative grid items-end gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-4">The Sève letter</p>
            <h2 className="text-4xl leading-[1.02] md:text-6xl">
              Ten percent off,
              <br />
              <em className="text-forest">and nothing you don&apos;t need.</em>
            </h2>
          </div>
          <div>
            <p className="mb-5 text-stone">One thoughtful email a fortnight: new arrivals, routines and members-only offers. Unsubscribe any time.</p>
            <Newsletter />
          </div>
        </div>
      </div>
    </section>
  );
}
