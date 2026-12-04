"use client";
import { Heart } from "lucide-react";
import { useWishlist } from "@/store/wishlist";
import { useUI } from "@/store/ui";
import { useMounted } from "@/lib/hooks";
import { cn } from "@/lib/format";

export function WishlistButton({ slug, name, className, withLabel }: { slug: string; name: string; className?: string; withLabel?: boolean }) {
  const mounted = useMounted();
  const active = useWishlist((s) => s.slugs.includes(slug)) && mounted;
  const toggle = useWishlist((s) => s.toggle);
  const toast = useUI((s) => s.toast);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(slug);
        toast(active ? "Removed from wishlist" : "Saved to wishlist");
      }}
      className={cn(
        "inline-flex items-center justify-center gap-2 transition",
        withLabel ? "btn-outline" : "h-10 w-10 rounded-full bg-ivory/85 backdrop-blur hover:bg-ivory",
        className,
      )}
    >
      <Heart size={16} strokeWidth={1.6} className={cn("transition", active && "fill-clay text-clay")} />
      {withLabel && <span>{active ? "Saved" : "Wishlist"}</span>}
    </button>
  );
}
