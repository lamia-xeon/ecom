import Link from "next/link";
import type { Product } from "@/lib/types";
import { brandMap } from "@/data/brands";
import { ProductVisual } from "./ProductVisual";
import { Price } from "@/components/ui/Price";
import { Rating } from "@/components/ui/Rating";
import { WishlistButton } from "./WishlistButton";
import { AddToCartButton } from "./AddToCartButton";
import { discountPercent, cn } from "@/lib/format";

export function ProductCard({ product, className, priority }: { product: Product; className?: string; priority?: boolean }) {
  const brand = brandMap[product.brand];
  const off = discountPercent(product.price, product.compareAt);
  return (
    <article className={cn("group relative flex flex-col", className)} data-testid="product-card" data-priority={priority || undefined}>
      <Link href={`/product/${product.slug}/`} className="relative block aspect-[4/5] overflow-hidden rounded-[22px] bg-bone">
        <div className="h-full w-full transition-transform duration-[1200ms] ease-(--ease-lux) group-hover:scale-[1.045]">
          <ProductVisual product={product} />
        </div>
        <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5">
          {product.stock <= 0 && <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] tracking-wide text-ivory">Sold out</span>}
          {product.isNew && <span className="rounded-full bg-ivory/90 px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase">New</span>}
          {off > 0 && <span className="rounded-full bg-clay px-2.5 py-1 text-[10px] text-ivory">−{off}%</span>}
          {product.bestseller && !product.isNew && <span className="rounded-full bg-forest px-2.5 py-1 font-mono text-[10px] tracking-wider text-ivory uppercase">Bestseller</span>}
        </div>
        <span className="sr-only">View {product.name}</span>
      </Link>
      <div className="absolute top-3 right-3">
        <WishlistButton slug={product.slug} name={product.name} />
      </div>
      <div className="mt-4 flex flex-1 flex-col gap-1.5 px-1">
        <p className="eyebrow !text-[10px]">{brand?.name}</p>
        <h3 className="font-display text-lg leading-tight">
          <Link href={`/product/${product.slug}/`} className="link-underline">
            {product.name}
          </Link>
        </h3>
        <Rating value={product.rating} count={product.reviewCount} />
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <Price price={product.price} compareAt={product.compareAt} />
          <AddToCartButton product={product} compact openDrawer={false} />
        </div>
      </div>
    </article>
  );
}
