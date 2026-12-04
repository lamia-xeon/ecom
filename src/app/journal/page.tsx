import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Journal } from "@/components/home/Sections";

export const metadata: Metadata = { title: "Journal", description: "Routines, ingredient explainers and family skincare advice.", alternates: { canonical: "/journal/" } };

export default function JournalPage() {
  return (
    <>
      <PageHeader eyebrow="The journal" title={<>Notes on <em className="text-forest">skin.</em></>} crumbs={[{ label: "Home", href: "/" }, { label: "Journal" }]}>
        Practical, evidence-led writing on routines, ingredients and caring for the whole family&apos;s skin.
      </PageHeader>
      <div className="-mt-20">
        <Journal />
      </div>
    </>
  );
}
