"use client";
import { useMemo, useState, useEffect } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { products } from "@/data/products";
import { brands } from "@/data/brands";
import { audiences, concerns, productTypes, skinTypes } from "@/data/concerns";
import { filterProducts, sortProducts, priceBounds } from "@/lib/catalog";
import type { CatalogFilters, SortKey } from "@/lib/types";
import { ProductCard } from "@/components/product/ProductCard";
import { useLockBody } from "@/lib/hooks";
import { cn, formatPrice } from "@/lib/format";

const PAGE = 12;

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "popular", label: "Most popular" },
  { value: "newest", label: "Newest" },
  { value: "rating", label: "Top rated" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

const priceRanges = [
  { label: "Under ৳1,000", min: 0, max: 999 },
  { label: "৳1,000 – ৳2,000", min: 1000, max: 2000 },
  { label: "৳2,000 – ৳3,000", min: 2000, max: 3000 },
  { label: "Over ৳3,000", min: 3000, max: 99999 },
];

type Base = Partial<Pick<CatalogFilters, "audience" | "brands" | "concerns">>;

/** Reads filters from the URL so result pages are shareable and survive refreshes. */
function useFilterParams() {
  const sp = useSearchParams();
  return useMemo(() => {
    const all = (k: string) => sp.getAll(k).filter(Boolean);
    const num = (k: string) => (sp.get(k) ? Number(sp.get(k)) : undefined);
    return {
      q: sp.get("q") ?? undefined,
      audience: all("audience") as CatalogFilters["audience"],
      brands: all("brand"),
      types: all("type") as CatalogFilters["types"],
      skinTypes: all("skin") as CatalogFilters["skinTypes"],
      concerns: all("concern") as CatalogFilters["concerns"],
      minPrice: num("min"),
      maxPrice: num("max"),
      inStock: sp.get("stock") === "1",
      onSale: sp.get("sale") === "1",
      sort: (sp.get("sort") as SortKey) || "popular",
    };
  }, [sp]);
}

export function Catalog({ base = {}, hide = [], showQuery = false }: { base?: Base; hide?: ("audience" | "brand" | "concern")[]; showQuery?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const f = useFilterParams();
  const [visible, setVisible] = useState(PAGE);
  const [drawer, setDrawer] = useState(false);
  useLockBody(drawer);

  const merged: CatalogFilters = {
    ...f,
    audience: base.audience ?? f.audience,
    brands: base.brands ?? f.brands,
    concerns: base.concerns ?? f.concerns,
  };
  const results = useMemo(() => sortProducts(filterProducts(products, merged), f.sort), [JSON.stringify(merged), f.sort]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => setVisible(PAGE), [sp]);

  const update = (mut: (p: URLSearchParams) => void) => {
    const p = new URLSearchParams(sp.toString());
    mut(p);
    const qs = p.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };
  const toggle = (key: string, value: string) =>
    update((p) => {
      const cur = p.getAll(key);
      p.delete(key);
      (cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value]).forEach((v) => p.append(key, v));
    });
  const setFlag = (key: string, on: boolean) => update((p) => (on ? p.set(key, "1") : p.delete(key)));
  const setRange = (min?: number, max?: number) =>
    update((p) => {
      p.delete("min");
      p.delete("max");
      if (min != null) p.set("min", String(min));
      if (max != null) p.set("max", String(max));
    });
  const clearAll = () => update((p) => [...p.keys()].filter((k) => k !== "q" && k !== "sort").forEach((k) => p.delete(k)));

  const chips: { label: string; onRemove: () => void }[] = [
    ...(f.audience ?? []).map((v) => ({ label: audiences.find((a) => a.slug === v)?.name ?? v, onRemove: () => toggle("audience", v) })),
    ...f.brands!.map((v) => ({ label: brands.find((b) => b.slug === v)?.name ?? v, onRemove: () => toggle("brand", v) })),
    ...(f.types ?? []).map((v) => ({ label: productTypes.find((t) => t.slug === v)?.name ?? v, onRemove: () => toggle("type", v) })),
    ...(f.skinTypes ?? []).map((v) => ({ label: `${skinTypes.find((t) => t.slug === v)?.name} skin`, onRemove: () => toggle("skin", v) })),
    ...(f.concerns ?? []).map((v) => ({ label: concerns.find((c) => c.slug === v)?.name ?? v, onRemove: () => toggle("concern", v) })),
    ...(f.minPrice != null || f.maxPrice != null
      ? [{ label: `${formatPrice(f.minPrice ?? 0)} – ${f.maxPrice && f.maxPrice < 99999 ? formatPrice(f.maxPrice) : "+"}`, onRemove: () => setRange() }]
      : []),
    ...(f.inStock ? [{ label: "In stock", onRemove: () => setFlag("stock", false) }] : []),
    ...(f.onSale ? [{ label: "On offer", onRemove: () => setFlag("sale", false) }] : []),
  ];

  const panel = (
    <FilterPanel
      f={f}
      hide={hide}
      toggle={toggle}
      setFlag={setFlag}
      setRange={setRange}
      counts={(key, value) => {
        const probe: CatalogFilters = { ...merged, [key]: [value] };
        return filterProducts(products, probe).length;
      }}
    />
  );

  return (
    <div className="container-lux">
      <div className="sticky top-16 z-20 -mx-5 mb-8 flex items-center justify-between gap-4 border-y border-line bg-ivory/90 px-5 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8 md:top-20 lg:-mx-12 lg:px-12">
        <div className="flex items-center gap-3">
          <button className="btn-outline px-4 py-2 text-xs lg:hidden" onClick={() => setDrawer(true)}>
            <SlidersHorizontal size={14} /> Filters {chips.length > 0 && `(${chips.length})`}
          </button>
          <p className="text-sm text-stone" aria-live="polite">
            <span className="font-medium text-ink">{results.length}</span> {results.length === 1 ? "product" : "products"}
            {showQuery && f.q && (
              <>
                {" "}
                for “<span className="text-ink">{f.q}</span>”
              </>
            )}
          </p>
        </div>
        <label className="relative flex items-center gap-2 text-sm">
          <span className="hidden text-stone sm:inline">Sort by</span>
          <select
            value={f.sort}
            onChange={(e) => update((p) => (e.target.value === "popular" ? p.delete("sort") : p.set("sort", e.target.value)))}
            className="cursor-pointer appearance-none rounded-full border border-line bg-transparent py-2 pr-9 pl-4 text-sm outline-none hover:border-ink"
            aria-label="Sort products"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-3" />
        </label>
      </div>

      <div className="grid gap-10 lg:grid-cols-[260px_1fr] xl:gap-14">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-40 max-h-[calc(100vh-11rem)] overflow-y-auto pr-2 pb-10">{panel}</div>
        </aside>

        <div>
          {chips.length > 0 && (
            <div className="mb-8 flex flex-wrap items-center gap-2">
              {chips.map((c) => (
                <button key={c.label} onClick={c.onRemove} className="chip bg-bone" aria-label={`Remove filter ${c.label}`}>
                  {c.label} <X size={12} />
                </button>
              ))}
              <button onClick={clearAll} className="ml-1 text-xs text-stone underline underline-offset-4 hover:text-ink">
                Clear all
              </button>
            </div>
          )}

          {results.length === 0 ? (
            <div className="rounded-[28px] border border-dashed border-line py-24 text-center">
              <p className="font-display text-3xl">Nothing matches, yet.</p>
              <p className="mx-auto mt-3 max-w-sm text-stone">Try removing a filter or searching for a broader term such as “serum” or “moisturiser”.</p>
              {chips.length > 0 && (
                <button onClick={clearAll} className="btn-outline mt-6">
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <>
              <motion.div layout className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 xl:grid-cols-3">
                <AnimatePresence initial={false}>
                  {results.slice(0, visible).map((p) => (
                    <motion.div key={p.slug} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                      <ProductCard product={p} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
              {visible < results.length && (
                <div className="mt-16 flex flex-col items-center gap-4">
                  <p className="text-xs text-stone">
                    Showing {visible} of {results.length}
                  </p>
                  <div className="h-px w-48 overflow-hidden bg-line">
                    <div className="h-full bg-ink" style={{ width: `${(visible / results.length) * 100}%` }} />
                  </div>
                  <button className="btn-outline" onClick={() => setVisible((v) => v + PAGE)}>
                    Load more
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <AnimatePresence>
        {drawer && (
          <motion.div className="fixed inset-0 z-[60] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-ink/40" onClick={() => setDrawer(false)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-[28px] bg-ivory"
            >
              <div className="flex items-center justify-between border-b border-line px-6 py-4">
                <p className="font-display text-2xl">Filters</p>
                <button onClick={() => setDrawer(false)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-bone" aria-label="Close filters" autoFocus>
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-4">{panel}</div>
              <div className="grid grid-cols-2 gap-3 border-t border-line p-4">
                <button className="btn-outline" onClick={clearAll}>
                  Clear
                </button>
                <button className="btn-primary" onClick={() => setDrawer(false)}>
                  Show {results.length}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

type FP = ReturnType<typeof useFilterParams>;

function FilterPanel({
  f,
  hide,
  toggle,
  setFlag,
  setRange,
  counts,
}: {
  f: FP;
  hide: string[];
  toggle: (k: string, v: string) => void;
  setFlag: (k: string, on: boolean) => void;
  setRange: (min?: number, max?: number) => void;
  counts: (key: keyof CatalogFilters, value: string) => number;
}) {
  const [min, setMin] = useState(f.minPrice?.toString() ?? "");
  const [max, setMax] = useState(f.maxPrice && f.maxPrice < 99999 ? f.maxPrice.toString() : "");
  useEffect(() => {
    setMin(f.minPrice?.toString() ?? "");
    setMax(f.maxPrice && f.maxPrice < 99999 ? f.maxPrice.toString() : "");
  }, [f.minPrice, f.maxPrice]);

  return (
    <div className="divide-y divide-line">
      <Group title="Availability" defaultOpen>
        <Check label="In stock only" checked={!!f.inStock} onChange={() => setFlag("stock", !f.inStock)} />
        <Check label="On offer" checked={!!f.onSale} onChange={() => setFlag("sale", !f.onSale)} />
      </Group>
      {!hide.includes("audience") && (
        <Group title="Shop for" defaultOpen>
          {audiences.map((a) => (
            <Check key={a.slug} label={a.name} count={counts("audience", a.slug)} checked={!!f.audience?.includes(a.slug)} onChange={() => toggle("audience", a.slug)} />
          ))}
        </Group>
      )}
      <Group title="Category" defaultOpen>
        {productTypes.map((t) => (
          <Check key={t.slug} label={t.name} count={counts("types", t.slug)} checked={!!f.types?.includes(t.slug)} onChange={() => toggle("type", t.slug)} />
        ))}
      </Group>
      {!hide.includes("concern") && (
        <Group title="Skin concern">
          {concerns.map((c) => (
            <Check key={c.slug} label={c.name} count={counts("concerns", c.slug)} checked={!!f.concerns?.includes(c.slug)} onChange={() => toggle("concern", c.slug)} />
          ))}
        </Group>
      )}
      <Group title="Skin type">
        {skinTypes.map((s) => (
          <Check key={s.slug} label={s.name} count={counts("skinTypes", s.slug)} checked={!!f.skinTypes?.includes(s.slug)} onChange={() => toggle("skin", s.slug)} />
        ))}
      </Group>
      {!hide.includes("brand") && (
        <Group title="Brand">
          {brands.map((b) => (
            <Check key={b.slug} label={b.name} count={counts("brands", b.slug)} checked={!!f.brands?.includes(b.slug)} onChange={() => toggle("brand", b.slug)} />
          ))}
        </Group>
      )}
      <Group title="Price" defaultOpen>
        <div className="flex flex-col gap-1">
          {priceRanges.map((r) => {
            const active = f.minPrice === r.min && f.maxPrice === r.max;
            return (
              <Check key={r.label} label={r.label} checked={active} onChange={() => (active ? setRange() : setRange(r.min, r.max))} radio />
            );
          })}
        </div>
        <form
          className="mt-3 flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            setRange(min ? Number(min) : undefined, max ? Number(max) : undefined);
          }}
        >
          <label className="sr-only" htmlFor="pmin">
            Minimum price
          </label>
          <input id="pmin" inputMode="numeric" value={min} onChange={(e) => setMin(e.target.value.replace(/\D/g, ""))} placeholder={`৳${priceBounds.min}`} className="field px-3 py-2" />
          <span className="text-stone">–</span>
          <label className="sr-only" htmlFor="pmax">
            Maximum price
          </label>
          <input id="pmax" inputMode="numeric" value={max} onChange={(e) => setMax(e.target.value.replace(/\D/g, ""))} placeholder={`৳${priceBounds.max}`} className="field px-3 py-2" />
          <button type="submit" className="btn-outline shrink-0 px-3 py-2 text-xs">
            Go
          </button>
        </form>
      </Group>
    </div>
  );
}

function Group({ title, children, defaultOpen }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="py-4">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between text-left" aria-expanded={open}>
        <span className="eyebrow !text-ink">{title}</span>
        <ChevronDown size={14} className={cn("transition", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
            <div className="flex flex-col gap-0.5 pt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Check({ label, checked, onChange, count, radio }: { label: string; checked: boolean; onChange: () => void; count?: number; radio?: boolean }) {
  const disabled = count === 0 && !checked;
  return (
    <label className={cn("group flex cursor-pointer items-center gap-3 rounded-lg py-1.5 text-sm", disabled && "cursor-default opacity-40")}>
      <input type="checkbox" checked={checked} onChange={onChange} disabled={disabled} className="peer sr-only" />
      <span
        className={cn(
          "grid h-[18px] w-[18px] shrink-0 place-items-center border transition peer-focus-visible:ring-2 peer-focus-visible:ring-forest peer-focus-visible:ring-offset-2",
          radio ? "rounded-full" : "rounded-[5px]",
          checked ? "border-forest bg-forest" : "border-ink/30 group-hover:border-ink",
        )}
      >
        {checked && <span className={cn("bg-ivory", radio ? "h-1.5 w-1.5 rounded-full" : "h-2 w-2 rounded-[2px]")} />}
      </span>
      <span className="flex-1">{label}</span>
      {count != null && <span className="font-mono text-[10px] text-stone">{count}</span>}
    </label>
  );
}
