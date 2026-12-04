import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/Prose";
import { deliveryMethods, FREE_DELIVERY_THRESHOLD } from "@/lib/pricing";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = { title: "Shipping & returns", alternates: { canonical: "/shipping-returns/" } };

export default function Page() {
  return (
    <LegalPage
      eyebrow="Help"
      title="Shipping & returns"
      sections={[
        {
          h: "Delivery options",
          p: (
            <>
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line text-stone"><tr><th className="py-2 font-normal">Method</th><th className="font-normal">Time</th><th className="text-right font-normal">Fee</th></tr></thead>
                <tbody className="divide-y divide-line">
                  {deliveryMethods.map((d) => (
                    <tr key={d.id}><td className="py-3">{d.label}</td><td>{d.eta}</td><td className="text-right">{formatPrice(d.fee)}</td></tr>
                  ))}
                </tbody>
              </table>
              <p>Standard delivery is free on orders of {formatPrice(FREE_DELIVERY_THRESHOLD)} or more after discounts.</p>
            </>
          ),
        },
        { h: "Order tracking", p: <p>You&apos;ll receive an SMS with a tracking link when your order is dispatched. Our courier will call before delivery.</p> },
        { h: "Returns", p: <><p>Unopened, unused products in original packaging can be returned within 7 days of delivery.</p><p>For hygiene reasons, opened products can only be returned if faulty or if you experience a reaction (please include a photo).</p></> },
        { h: "Refunds", p: <p>Refunds are issued to the original payment method within 5–7 business days of receiving your return. Cash-on-delivery orders are refunded via bKash or bank transfer.</p> },
        { h: "Damaged items", p: <p>If something arrives damaged, contact us within 48 hours with photos and we&apos;ll send a replacement at no cost.</p> },
      ]}
    />
  );
}
