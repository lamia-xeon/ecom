"use client";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { croppedImage, homeImages } from "@/data/images";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const word = (text: string, i: number, className = "") => (
    <span className="inline-block overflow-hidden pr-[0.06em] pb-[0.08em] align-bottom">
      <motion.span
        className={`inline-block ${className}`}
        initial={reduce ? false : { y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay: 0.15 + i * 0.09, ease }}
      >
        {text}
      </motion.span>
    </span>
  );

  return (
    <section ref={ref} className="grain relative -mt-16 overflow-hidden md:-mt-20">
      {/* arch backdrop */}
      <div className="pointer-events-none absolute top-0 right-[-10%] h-[115%] w-[70%] rounded-b-full bg-gradient-to-b from-sage-light via-bone to-ivory md:right-[4%] md:w-[46%]" />
      <div className="pointer-events-none absolute top-[18%] right-[8%] hidden h-[62%] w-[34%] rounded-t-full border border-forest/10 md:block" />

      <div className="container-lux relative grid min-h-[100svh] items-center gap-6 pt-24 pb-12 md:grid-cols-12 md:pt-28">
        <motion.div style={{ opacity: fade }} className="relative z-10 md:col-span-7">
          <motion.p className="eyebrow mb-6 flex items-center gap-3" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.8 }}>
            <span className="h-px w-10 bg-stone/50" /> Autumn/Winter Edit · Nº 04
          </motion.p>
          <h1 className="text-[15vw] leading-[0.88] tracking-[-0.035em] md:text-[8.4vw] xl:text-[132px]">
            {word("Skin,", 0)}
            <br />
            {word("rooted", 1, "italic text-forest")} {word("in", 2)}
            <br />
            {word("nature.", 3)}
          </h1>
          <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.9, ease }}>
            <p className="mt-8 max-w-md text-lg text-stone">
              A considered edit of skincare from ten independent houses. For women, men and the littlest skin in the family.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/shop/" className="btn-primary group">
                Shop the edit <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </Link>
              <Link href="/concerns/" className="btn-outline">
                Find your routine
              </Link>
            </div>
            <dl className="mt-14 hidden max-w-lg grid-cols-3 gap-6 border-t border-line pt-6 md:grid">
              {[
                ["10", "independent brands"],
                ["50", "curated formulas"],
                ["4.7★", "average rating"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-3xl">{n}</dd>
                  <dd className="mt-1 text-xs text-stone">{l}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </motion.div>

        <motion.div style={{ y }} className="relative h-[52svh] md:col-span-5 md:h-[80svh]">
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.2, ease }}
            className="absolute inset-x-[4%] top-[4%] bottom-0 overflow-hidden rounded-t-full shadow-[0_30px_80px_-40px_rgba(36,35,31,0.45)] md:inset-x-[6%]"
          >
            <img
              src={croppedImage(homeImages.hero, 900, 1300)}
              srcSet={`${croppedImage(homeImages.hero, 600, 867)} 600w, ${croppedImage(homeImages.hero, 900, 1300)} 900w, ${croppedImage(homeImages.hero, 1300, 1878)} 1300w`}
              sizes="(min-width: 768px) 38vw, 92vw"
              alt="Amber dropper bottle of serum among fresh green leaves"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.3, duration: 0.8, ease }}
            className="absolute right-0 bottom-[14%] hidden max-w-[210px] rounded-2xl border border-white/60 bg-ivory/70 p-4 text-xs shadow-lg backdrop-blur-md md:block"
          >
            <p className="eyebrow !text-[9.5px]">Featured · Atelier Sève</p>
            <p className="mt-1.5 font-display text-lg leading-tight">Sap Renewal Serum</p>
            <p className="mt-1 text-stone">Birch sap & bakuchiol. Retinol-free renewal.</p>
            <Link href="/product/sap-renewal-serum/" className="mt-3 inline-flex items-center gap-1 font-medium text-forest">
              Discover <ArrowRight size={12} />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <div className="container-lux relative hidden pb-8 md:block">
        <p className="eyebrow flex items-center gap-3">
          <span className="relative block h-8 w-px overflow-hidden bg-stone/20">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2s_ease-in-out_infinite] bg-ink" />
          </span>
          Scroll to explore
        </p>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
