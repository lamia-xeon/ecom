import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { DetailsAccordion } from "@/components/product/DetailsAccordion";

export const metadata: Metadata = { title: "FAQ", description: "Answers on delivery, payment, returns and product authenticity.", alternates: { canonical: "/faq/" } };

const groups = [
  {
    title: "Orders & payment",
    items: [
      ["Which payment methods do you accept?", "Cash on delivery, bKash, Nagad, and Visa, Mastercard or American Express cards."],
      ["Can I change or cancel my order?", "Yes, until it's dispatched. Contact us with your order number as soon as possible."],
      ["How do coupon codes work?", "Enter your code in the bag or at checkout. One code per order; some codes have a minimum spend."],
    ],
  },
  {
    title: "Delivery",
    items: [
      ["How long does delivery take?", "1–2 business days inside Dhaka, 3–5 business days elsewhere in Bangladesh. Express same-day delivery is available in Dhaka for orders placed before 2pm."],
      ["How much is delivery?", "৳80 inside Dhaka, ৳150 outside Dhaka, ৳250 for express. Standard delivery is free on orders over ৳5,000."],
    ],
  },
  {
    title: "Products",
    items: [
      ["Are your products authentic?", "Yes. We buy directly from brands or their authorised distributors, and we store products away from heat and light."],
      ["Which products suit sensitive skin?", "Filter by ‘Sensitive’ skin type in the shop, or browse the Sensitivity concern page. Always patch-test new products."],
      ["Are products safe during pregnancy?", "Many are, but avoid retinoids and high-strength salicylic acid. Check with your doctor if unsure."],
    ],
  },
];

export default function FAQPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) => g.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader eyebrow="Help centre" title={<>Frequently <em className="text-forest">asked.</em></>} crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}>
        Can&apos;t find what you need? <Link href="/contact/" className="underline">Contact us</Link>.
      </PageHeader>
      <div className="container-lux max-w-4xl space-y-14">
        {groups.map((g) => (
          <section key={g.title}>
            <h2 className="mb-4 text-3xl">{g.title}</h2>
            <DetailsAccordion items={g.items.map(([q, a]) => ({ title: q, content: <p>{a}</p> }))} />
          </section>
        ))}
      </div>
    </>
  );
}
