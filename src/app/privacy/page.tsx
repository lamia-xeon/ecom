import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/Prose";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy/" } };

export default function Page() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy policy"
      updated="1 December 2026"
      sections={[
        { h: "What we collect", p: <p>When you place an order we collect your name, contact details and delivery address. In this demonstration build, your bag, wishlist and last order are stored only in your browser&apos;s local storage and never sent to a server.</p> },
        { h: "How we use it", p: <p>To process and deliver orders, respond to enquiries and, if you opt in, send our newsletter. We never sell personal data.</p> },
        { h: "Payments", p: <p>Card and mobile-wallet payments are handled by licensed payment providers. We do not store full card numbers.</p> },
        { h: "Cookies & storage", p: <p>We use essential browser storage to remember your bag and wishlist. You can clear it at any time from your browser settings.</p> },
        { h: "Your rights", p: <p>You can ask to see, correct or delete the personal data we hold about you by contacting us.</p> },
      ]}
    />
  );
}
