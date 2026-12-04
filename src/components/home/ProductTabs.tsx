"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { products } from "@/data/products";
import { sortProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/format";

const tabs = [
  { key: "best", label: "Bestsellers", list: () => sortProducts(products, "popular").slice(0, 8) },
  { key: "new", label: "New in", list: () => sortProducts(products, "newest").slice(0, 8) },
  { key: "sale", label: "On offer", list: () => sortProducts(products.filter((p) => (p.compareAt ?? 0) > p.price), "popular").slice(0, 8) },
] as const;

export function ProductTabs() {
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("best");
  const current = tabs.find((t) => t.key === tab)!;
  return (
    <section className="container-lux py-20 md:py-32">
      <SectionHeading eyebrow="03 — Trending now" title={<>What everyone is <em className="text-forest">reaching for.</em></>} href="/shop/" cta="Shop all" />
      <div role="tablist" aria-label="Product collections" className="mb-10 flex gap-2 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            aria-controls={`panel-${t.key}`}
            onClick={() => setTab(t.key)}
            className={cn("relative rounded-full px-5 py-2.5 text-sm whitespace-nowrap transition", tab === t.key ? "text-ivory" : "hover:bg-bone")}
          >
            {tab === t.key && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          id={`panel-${tab}`}
          role="tabpanel"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4"
        >
          {current.list().map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
