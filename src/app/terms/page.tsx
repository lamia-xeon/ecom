import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/Prose";

export const metadata: Metadata = { title: "Terms & conditions", alternates: { canonical: "/terms/" } };

export default function Page() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & conditions"
      updated="1 December 2026"
      sections={[
        { h: "About these terms", p: <p>These terms apply to purchases made on Sève. By placing an order you agree to them.</p> },
        { h: "Prices & availability", p: <p>Prices are in Bangladeshi Taka and include VAT. We may correct pricing errors and cancel affected orders with a full refund.</p> },
        { h: "Orders", p: <p>An order is accepted when we dispatch it. We may decline orders that appear fraudulent or exceed reasonable personal quantities.</p> },
        { h: "Product information", p: <p>We take care to describe products accurately, but packaging and formulas may change. Always read the label before use and patch-test new products.</p> },
        { h: "Liability", p: <p>Nothing in these terms limits rights you have under the Consumer Rights Protection Act 2009.</p> },
      ]}
    />
  );
}
