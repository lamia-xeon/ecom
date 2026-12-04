import { Suspense, type ComponentProps } from "react";
import { Catalog } from "./Catalog";

function Skeleton() {
  return (
    <div className="container-lux grid grid-cols-2 gap-6 xl:grid-cols-4" aria-busy>
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="aspect-[4/5] animate-pulse rounded-[22px] bg-bone" />
      ))}
    </div>
  );
}

/** useSearchParams needs a Suspense boundary under static export. */
export function CatalogShell(props: ComponentProps<typeof Catalog>) {
  return (
    <Suspense fallback={<Skeleton />}>
      <Catalog {...props} />
    </Suspense>
  );
}
