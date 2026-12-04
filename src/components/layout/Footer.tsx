import Link from "next/link";
import { audiences, concerns } from "@/data/concerns";
import { site } from "@/lib/site";
import { Newsletter } from "./Newsletter";

const cols = [
  { title: "Shop", links: [...audiences.map((a) => ({ href: `/${a.slug}/`, label: a.name })), { href: "/shop/", label: "All products" }, { href: "/shop/?sale=1", label: "Offers" }, { href: "/brands/", label: "Brands" }] },
  { title: "Concerns", links: concerns.slice(0, 6).map((c) => ({ href: `/concerns/${c.slug}/`, label: c.name })) },
  { title: "Help", links: [{ href: "/faq/", label: "FAQ" }, { href: "/shipping-returns/", label: "Shipping & returns" }, { href: "/contact/", label: "Contact us" }, { href: "/cart/", label: "Your bag" }, { href: "/wishlist/", label: "Wishlist" }] },
  { title: "Atelier", links: [{ href: "/about/", label: "About us" }, { href: "/privacy/", label: "Privacy policy" }, { href: "/terms/", label: "Terms & conditions" }] },
];

export function Footer() {
  return (
    <footer className="grain mt-24 bg-deep text-ivory md:mt-32">
      <div className="container-lux grid gap-14 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-display text-6xl leading-none md:text-8xl">
            Sève<span className="text-clay">.</span>
          </p>
          <p className="mt-6 max-w-sm text-ivory/65">Sap, in French: what rises through a plant and keeps it alive. We look for the same thing in skincare.</p>
          <div className="mt-10 max-w-md">
            <p className="eyebrow mb-3 !text-ivory/50">The Sève letter</p>
            <Newsletter dark />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-7">
          {cols.map((c) => (
            <div key={c.title}>
              <p className="eyebrow mb-5 !text-ivory/50">{c.title}</p>
              <ul className="flex flex-col gap-3 text-sm">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-underline text-ivory/80 hover:text-ivory">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-lux flex flex-col gap-4 py-6 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Sève Skincare Atelier · {site.address}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {["Cash on delivery", "bKash", "Nagad", "Visa", "Mastercard"].map((m) => (
              <span key={m} className="rounded-md border border-ivory/15 px-2 py-1 font-mono text-[10px] tracking-wider uppercase">
                {m}
              </span>
            ))}
          </div>
          <p className="md:text-right">Demonstration store. Products, brands and prices are illustrative.</p>
        </div>
      </div>
    </footer>
  );
}
