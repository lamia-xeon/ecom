import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { CatalogShell } from "@/components/shop/CatalogShell";
import { SearchBox } from "@/components/shop/SearchBox";
import { Suspense } from "react";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

export default function SearchPage() {
  return (
    <>
      <PageHeader eyebrow="Search" title={<>Find your <em className="text-forest">formula.</em></>} crumbs={[{ label: "Home", href: "/" }, { label: "Search" }]} />
      <div className="container-lux -mt-4 mb-10">
        <Suspense>
          <SearchBox />
        </Suspense>
      </div>
      <CatalogShell showQuery />
    </>
  );
}
