"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { productMap } from "@/data/products";
import { ProductPhoto } from "@/components/product/ProductPhoto";
import { Price } from "@/components/ui/Price";
import { AddToCartButton } from "@/components/product/AddToCartButton";

const product = productMap["vitamin-c-15-serum"];

const callouts = [
  { k: "15%", title: "Ethyl ascorbic acid", text: "A stable vitamin C derivative that resists oxidation, so the bottle you finish works like the one you opened." },
  { k: "0.5%", title: "Ferulic acid", text: "Doubles the photoprotective effect of vitamins C and E when they're used together." },
  { k: "2 wk", title: "Visible brightness", text: "In a 28-person consumer study, 86% reported brighter-looking skin after 14 days. (Demonstration data.)" },
];

/** Pinned, scroll-scrubbed product story. Falls back to a static stack without JS or with reduced motion. */
export function Spotlight() {
  const root = useRef<HTMLElement>(null);
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=1800",
            scrub: 0.8,
            pin: ".spot-pin",
            onUpdate: (self) => setAngle(Math.sin(self.progress * Math.PI * 2) * 0.9),
          },
        });
        tl.from(".spot-visual", { scale: 0.8, rotate: -6, duration: 1 })
          .from(".spot-ring", { scale: 0.4, opacity: 0, duration: 1 }, 0)
          .from(".spot-callout", { opacity: 0, y: 40, stagger: 0.6, duration: 0.6 }, 0.4)
          .to(".spot-visual", { rotate: 4, duration: 1.4 }, 0.6);
      });
    }, root);
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section ref={root} className="bg-deep text-ivory" aria-labelledby="spot-title">
      <div className="spot-pin container-lux grid min-h-screen items-center gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow !text-ivory/50">04 — Product spotlight</p>
          <h2 id="spot-title" className="mt-5 text-5xl leading-[0.98] md:text-6xl">
            Brightness,
            <br />
            <em className="text-[#e4c27d]">measured.</em>
          </h2>
          <p className="mt-6 max-w-sm text-ivory/65">{product.description}</p>
          <div className="mt-8 flex items-center gap-5">
            <Price price={product.price} compareAt={product.compareAt} large />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <AddToCartButton product={product} className="!bg-ivory !text-deep hover:!bg-[#e4c27d]" />
            <Link href={`/product/${product.slug}/`} className="btn border border-ivory/25 text-ivory hover:bg-ivory/10">
              Details
            </Link>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[520px] lg:col-span-4">
          <div className="spot-ring absolute inset-[6%] rounded-full border border-ivory/15" />
          <div className="spot-ring absolute inset-[18%] rounded-full border border-dashed border-ivory/15" />
          <div className="spot-ring absolute inset-[14%] rounded-full bg-[radial-gradient(circle,rgba(228,194,125,0.28),transparent_65%)]" />
          <div className="spot-visual absolute inset-[11%] overflow-hidden rounded-full shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)] ring-1 ring-[#e4c27d]/30">
            <div className="h-full w-full" style={{ transform: `scale(1.1) translateX(${angle * 3}%)` }}>
              <ProductPhoto product={product} width={900} height={900} sizes="(min-width: 1024px) 34vw, 80vw" />
            </div>
          </div>
        </div>

        <ol className="space-y-8 lg:col-span-4">
          {callouts.map((c) => (
            <li key={c.title} className="spot-callout border-t border-ivory/15 pt-6">
              <p className="font-display text-4xl text-[#e4c27d]">{c.k}</p>
              <p className="mt-2 font-medium">{c.title}</p>
              <p className="mt-1 text-sm text-ivory/60">{c.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
