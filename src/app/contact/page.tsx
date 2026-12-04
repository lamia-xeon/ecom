import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/layout/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact us", description: "Questions about an order or a product? Our team replies within one working day.", alternates: { canonical: "/contact/" } };

export default function ContactPage() {
  const items = [
    { icon: Mail, label: "Email", value: site.email },
    { icon: Phone, label: "Phone & WhatsApp", value: site.phone },
    { icon: MapPin, label: "Atelier", value: site.address },
    { icon: Clock, label: "Hours", value: "Sat–Thu, 10am–8pm" },
  ];
  return (
    <>
      <PageHeader eyebrow="Contact" title={<>We&apos;d love to <em className="text-forest">hear from you.</em></>} crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}>
        Order questions, product advice or partnership enquiries. A real person replies within one working day.
      </PageHeader>
      <div className="container-lux grid gap-14 lg:grid-cols-12">
        <ul className="space-y-6 lg:col-span-4">
          {items.map(({ icon: Icon, label, value }) => (
            <li key={label} className="flex gap-4 border-b border-line pb-6">
              <Icon size={20} strokeWidth={1.4} className="mt-1 text-forest" />
              <div>
                <p className="eyebrow">{label}</p>
                <p className="mt-1">{value}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="lg:col-span-7 lg:col-start-6">
          <ContactForm />
        </div>
      </div>
    </>
  );
}
