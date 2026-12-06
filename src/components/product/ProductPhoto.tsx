import type { Product } from "@/lib/types";
import { brandMap } from "@/data/brands";
import { croppedImage, croppedSrcSet } from "@/data/images";
import { cn } from "@/lib/format";
import { ProductVisual } from "./ProductVisual";

/**
 * A product's photo at a fixed crop, for editorial layouts (fanned cards, arches, circles).
 * Falls back to the packaging illustration when the product has no photo.
 */
export function ProductPhoto({
  product,
  width = 600,
  height = 750,
  sizes = "(min-width: 768px) 25vw, 50vw",
  className,
  priority = false,
}: {
  product: Product;
  width?: number;
  height?: number;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  if (!product.image) return <ProductVisual product={product} className={className} />;
  return (
    <img
      src={croppedImage(product.image, width, height)}
      srcSet={croppedSrcSet(product.image, width, height)}
      sizes={sizes}
      alt={`${product.name} by ${brandMap[product.brand]?.name}`}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
