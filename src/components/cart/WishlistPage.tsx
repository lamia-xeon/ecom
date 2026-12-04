"use client";
import Link from "next/link";
import { Heart, X } from "lucide-react";
import { useWishlist } from "@/store/wishlist";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { useMounted } from "@/lib/hooks";
import { productMap } from "@/data/products";
import { brandMap } from "@/data/brands";
import { ProductVisual } from "@/components/product/ProductVisual";
import { Price } from "@/components/ui/Price";

export function WishlistPage() {
  const mounted = useMounted();
  const slugs = useWishlist((s) => s.slugs);
  const remove = useWishlist((s) => s.remove);
  const add = useCart((s) => s.add);
  const toast = useUI((s) => s.toast);
  const items = slugs.map((s) => productMap[s]).filter(Boolean);

  if (!mounted) return <div className="container-lux h-[50vh]" aria-busy />;

  const addAll = () => {
    const available = items.filter((p) => p.stock > 0);
    available.forEach((p) => add(p.slug, p.variants[0].id));
    toast(`${available.length} item${available.length === 1 ? "" : "s"} added to bag`);
  };

  return (
    <div className="container-lux pt-10 md:pt-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow mb-3">Saved for later</p>
          <h1 className="text-5xl md:text-7xl">Wishlist</h1>
        </div>
        {items.length > 0 && (
          <button className="btn-primary" onClick={addAll}>
            Add all to bag
          </button>
        )}
      </div>
      {items.length === 0 ? (
        <div className="mt-12 flex flex-col items-center rounded-[28px] border border-dashed border-line py-24 text-center">
          <Heart size={36} strokeWidth={1.2} />
          <p className="mt-5 font-display text-3xl">No favourites yet</p>
          <p className="mt-2 text-stone">Tap the heart on any product to save it here.</p>
          <Link href="/shop/" className="btn-primary mt-8">
            Discover products
          </Link>
        </div>
      ) : (
        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <li key={p.slug} className="group relative">
              <Link href={`/product/${p.slug}/`} className="block aspect-[4/5] overflow-hidden rounded-[22px] bg-bone">
                <ProductVisual product={p} />
              </Link>
              <button onClick={() => remove(p.slug)} className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-ivory/90 hover:bg-ivory" aria-label={`Remove ${p.name} from wishlist`}>
                <X size={15} />
              </button>
              <p className="eyebrow mt-4 !text-[10px]">{brandMap[p.brand].name}</p>
              <Link href={`/product/${p.slug}/`} className="font-display text-lg hover:underline">
                {p.name}
              </Link>
              <div className="mt-2 flex items-center justify-between">
                <Price price={p.price} compareAt={p.compareAt} />
                <button
                  className="btn-outline px-4 py-2 text-xs"
                  disabled={p.stock <= 0}
                  onClick={() => {
                    add(p.slug, p.variants[0].id);
                    remove(p.slug);
                    toast("Moved to bag");
                  }}
                >
                  {p.stock <= 0 ? "Sold out" : "Move to bag"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
