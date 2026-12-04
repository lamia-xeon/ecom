"use client";
import { useRecent } from "@/store/recent";
import { useMounted } from "@/lib/hooks";
import { productMap } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export function RecentlyViewed({ exclude, title = "Recently viewed" }: { exclude?: string; title?: string }) {
  const mounted = useMounted();
  const slugs = useRecent((s) => s.slugs);
  if (!mounted) return null;
  const list = slugs.filter((s) => s !== exclude && productMap[s]).slice(0, 4);
  if (!list.length) return null;
  return (
    <section className="container-lux py-16">
      <p className="eyebrow mb-3">Pick up where you left off</p>
      <h2 className="mb-10 text-3xl md:text-4xl">{title}</h2>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
        {list.map((s) => (
          <ProductCard key={s} product={productMap[s]} />
        ))}
      </div>
    </section>
  );
}
