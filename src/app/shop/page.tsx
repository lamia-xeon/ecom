import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { CatalogShell } from "@/components/shop/CatalogShell";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop all skincare",
  description: "Browse the full Sève edit: serums, cleansers, moisturisers, sunscreen and body care from ten independent brands.",
  alternates: { canonical: "/shop/" },
};

export default function ShopPage() {
  return (
    <>
      <PageHeader eyebrow="The full edit" title={<>Shop <em className="text-forest">everything.</em></>} crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}>
        {products.length} formulas, filtered by what your skin actually needs.
      </PageHeader>
      <CatalogShell />
    </>
  );
}
