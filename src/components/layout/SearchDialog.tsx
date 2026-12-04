"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useUI } from "@/store/ui";
import { useRecent } from "@/store/recent";
import { useLockBody } from "@/lib/hooks";
import { suggestions } from "@/lib/catalog";
import { productMap } from "@/data/products";
import { ProductVisual } from "@/components/product/ProductVisual";

const popular = ["vitamin c", "sunscreen", "ceramide", "baby", "shave", "niacinamide", "body butter"];

export function SearchDialog() {
  const open = useUI((s) => s.searchOpen);
  const setSearch = useUI((s) => s.setSearch);
  const recent = useRecent((s) => s.slugs);
  const router = useRouter();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const results = useMemo(() => suggestions(q, 8), [q]);
  useLockBody(open);

  useEffect(() => {
    if (!open) return;
    setQ("");
    setActive(-1);
    const t = setTimeout(() => input.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSearch(false);
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, setSearch]);

  const go = (href: string) => {
    setSearch(false);
    router.push(href);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setSearch(false)} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto mt-0 w-full max-w-3xl overflow-hidden bg-ivory shadow-2xl md:mt-[10vh] md:rounded-3xl"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (active >= 0 && results[active]) return go(results[active].href);
                if (q.trim()) go(`/search/?q=${encodeURIComponent(q.trim())}`);
              }}
              className="flex items-center gap-3 border-b border-line px-5 py-4 md:px-7 md:py-5"
            >
              <Search size={20} strokeWidth={1.5} className="text-stone" />
              <label htmlFor="site-search" className="sr-only">
                Search products, brands and categories
              </label>
              <input
                ref={input}
                id="site-search"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setActive(-1);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActive((a) => Math.min(results.length - 1, a + 1));
                  }
                  if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActive((a) => Math.max(-1, a - 1));
                  }
                }}
                placeholder="Search serums, brands, ingredients…"
                className="flex-1 bg-transparent font-display text-2xl outline-none placeholder:text-stone/60 md:text-3xl"
                role="combobox"
                aria-expanded={results.length > 0}
                aria-controls="search-results"
                aria-activedescendant={active >= 0 ? `sr-${active}` : undefined}
                autoComplete="off"
              />
              <button type="button" onClick={() => setSearch(false)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-bone" aria-label="Close search">
                <X size={20} />
              </button>
            </form>

            <div className="max-h-[65vh] overflow-y-auto px-5 py-6 md:px-7">
              {q.trim().length >= 2 ? (
                results.length ? (
                  <ul id="search-results" role="listbox" className="flex flex-col">
                    {results.map((r, i) => (
                      <li key={r.href} id={`sr-${i}`} role="option" aria-selected={i === active}>
                        <Link
                          href={r.href}
                          onClick={() => setSearch(false)}
                          className={`flex items-center justify-between rounded-xl px-3 py-3 transition ${i === active ? "bg-bone" : "hover:bg-bone/70"}`}
                        >
                          <span>
                            <Highlight text={r.label} q={q} />
                            <span className="ml-3 font-mono text-[10px] tracking-widest text-stone uppercase">{r.meta}</span>
                          </span>
                          <ArrowUpRight size={15} className="text-stone" />
                        </Link>
                      </li>
                    ))}
                    <li className="mt-3">
                      <Link href={`/search/?q=${encodeURIComponent(q.trim())}`} onClick={() => setSearch(false)} className="btn-outline w-full">
                        See all results for “{q.trim()}”
                      </Link>
                    </li>
                  </ul>
                ) : (
                  <p className="py-8 text-center text-stone">Nothing matches “{q}”. Try a brand, ingredient or product type.</p>
                )
              ) : (
                <div className="space-y-8">
                  <div>
                    <p className="eyebrow mb-3">Popular searches</p>
                    <div className="flex flex-wrap gap-2">
                      {popular.map((p) => (
                        <button key={p} onClick={() => setQ(p)} className="chip">
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                  {recent.length > 0 && (
                    <div>
                      <p className="eyebrow mb-3">Recently viewed</p>
                      <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
                        {recent.slice(0, 6).map((s) =>
                          productMap[s] ? (
                            <Link key={s} href={`/product/${s}/`} onClick={() => setSearch(false)} className="overflow-hidden rounded-xl bg-bone" title={productMap[s].name}>
                              <ProductVisual product={productMap[s]} />
                            </Link>
                          ) : null,
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Highlight({ text, q }: { text: string; q: string }) {
  const i = text.toLowerCase().indexOf(q.trim().toLowerCase());
  if (i < 0 || !q.trim()) return <span>{text}</span>;
  const n = q.trim().length;
  return (
    <span>
      {text.slice(0, i)}
      <mark className="bg-sage-light text-ink">{text.slice(i, i + n)}</mark>
      {text.slice(i + n)}
    </span>
  );
}
