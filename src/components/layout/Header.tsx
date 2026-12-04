"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Menu, Search, ShoppingBag, X, ArrowRight } from "lucide-react";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useUI } from "@/store/ui";
import { useLockBody, useMounted } from "@/lib/hooks";
import { audiences, concerns, productTypes } from "@/data/concerns";
import { brands } from "@/data/brands";
import { cn } from "@/lib/format";

type MenuKey = "shop" | "brands" | null;

export function Header() {
  const pathname = usePathname();
  const mounted = useMounted();
  const count = useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  const wish = useWishlist((s) => s.slugs.length);
  const { setCart, setSearch, menuOpen, setMenu } = useUI();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<MenuKey>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMenu(false);
  }, [pathname, setMenu]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearch]);

  useLockBody(menuOpen);

  const enter = (k: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(k);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 140);
  };

  const solid = scrolled || open !== null || pathname !== "/";

  return (
    <>
      <div className="bg-deep text-ivory/90">
        <div className="overflow-hidden whitespace-nowrap py-2 font-mono text-[10.5px] tracking-[0.2em] uppercase">
          <div className="animate-marquee inline-flex gap-16 pr-16" aria-hidden>
            {Array.from({ length: 2 }).flatMap((_, k) =>
              [
                "Free delivery on orders over ৳5,000",
                "Cash on delivery · bKash · Nagad · Card",
                "Code SEVE10 — 10% off your first order",
                "Ten independent brands, one atelier",
              ].map((t, i) => <span key={`${k}-${i}`}>{t}</span>),
            )}
          </div>
          <p className="sr-only">Free delivery on orders over ৳5,000. Use code SEVE10 for 10% off your first order.</p>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-40 transition-colors duration-500",
          solid ? "border-b border-line/70 bg-ivory/90 backdrop-blur-xl" : "bg-transparent",
        )}
        onMouseLeave={leave}
      >
        <div className="container-lux flex h-16 items-center justify-between gap-6 md:h-20">
          <div className="flex items-center gap-2 lg:hidden">
            <button className="-ml-2 grid h-10 w-10 place-items-center rounded-full hover:bg-bone" onClick={() => setMenu(true)} aria-label="Open menu">
              <Menu size={20} strokeWidth={1.5} />
            </button>
          </div>

          <Link href="/" className="font-display text-3xl tracking-tight md:text-[34px]" aria-label="Sève home">
            Sève<span className="text-clay">.</span>
          </Link>

          <nav aria-label="Primary" className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            <NavTrigger label="Shop" active={open === "shop"} onEnter={() => enter("shop")} onToggle={() => setOpen(open === "shop" ? null : "shop")} />
            {audiences.map((a) => (
              <NavLink key={a.slug} href={`/${a.slug}/`} onEnter={() => enter(null)}>
                {a.name}
              </NavLink>
            ))}
            <NavTrigger label="Brands" active={open === "brands"} onEnter={() => enter("brands")} onToggle={() => setOpen(open === "brands" ? null : "brands")} />
            <NavLink href="/shop/?sale=1" onEnter={() => enter(null)}>
              Offers
            </NavLink>
            <NavLink href="/about/" onEnter={() => enter(null)}>
              Atelier
            </NavLink>
          </nav>

          <div className="-mr-2 flex items-center gap-0.5">
            <button
              onClick={() => setSearch(true)}
              className="group flex h-10 items-center gap-2 rounded-full px-2.5 hover:bg-bone"
              aria-label="Search products"
            >
              <Search size={19} strokeWidth={1.5} />
              <kbd className="hidden rounded border border-line px-1.5 font-mono text-[10px] text-stone xl:inline">Ctrl K</kbd>
            </button>
            <Link href="/wishlist/" className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-bone" aria-label={`Wishlist, ${mounted ? wish : 0} items`}>
              <Heart size={19} strokeWidth={1.5} />
              {mounted && wish > 0 && <Badge n={wish} />}
            </Link>
            <button onClick={() => setCart(true)} className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-bone" aria-label={`Shopping bag, ${mounted ? count : 0} items`}>
              <ShoppingBag size={19} strokeWidth={1.5} />
              <AnimatePresence>{mounted && count > 0 && <Badge key={count} n={count} />}</AnimatePresence>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden border-b border-line bg-ivory shadow-[0_30px_60px_-30px_rgba(36,35,31,0.25)] lg:block"
              onMouseEnter={() => enter(open)}
            >
              {open === "shop" ? <ShopMega /> : <BrandsMega />}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenu(false)} />
    </>
  );
}

function Badge({ n }: { n: number }) {
  return (
    <motion.span
      initial={{ scale: 0.4 }}
      animate={{ scale: 1 }}
      exit={{ scale: 0 }}
      transition={{ type: "spring", stiffness: 500, damping: 18 }}
      className="absolute top-1 right-0.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-forest px-1 text-[10px] font-medium text-ivory"
    >
      {n}
    </motion.span>
  );
}

function NavLink({ href, children, onEnter }: { href: string; children: React.ReactNode; onEnter: () => void }) {
  const pathname = usePathname();
  const active = !href.includes("?") && pathname === href;
  return (
    <Link href={href} onMouseEnter={onEnter} className={cn("rounded-full px-4 py-2 text-[13.5px] transition hover:bg-bone", active && "bg-bone")}>
      {children}
    </Link>
  );
}

function NavTrigger({ label, active, onEnter, onToggle }: { label: string; active: boolean; onEnter: () => void; onToggle: () => void }) {
  return (
    <button onMouseEnter={onEnter} onClick={onToggle} aria-expanded={active} className={cn("rounded-full px-4 py-2 text-[13.5px] transition hover:bg-bone", active && "bg-bone")}>
      {label}
    </button>
  );
}

function ShopMega() {
  return (
    <div className="container-lux grid grid-cols-12 gap-10 py-10">
      <MegaCol title="By audience" className="col-span-2">
        {audiences.map((a) => (
          <MegaLink key={a.slug} href={`/${a.slug}/`}>
            {a.name}
          </MegaLink>
        ))}
        <MegaLink href="/shop/">Shop everything</MegaLink>
      </MegaCol>
      <MegaCol title="By category" className="col-span-3">
        <div className="grid grid-cols-2 gap-x-6">
          {productTypes.map((t) => (
            <MegaLink key={t.slug} href={`/shop/?type=${t.slug}`}>
              {t.name}
            </MegaLink>
          ))}
        </div>
      </MegaCol>
      <MegaCol title="By concern" className="col-span-3">
        <div className="grid grid-cols-2 gap-x-6">
          {concerns.map((c) => (
            <MegaLink key={c.slug} href={`/concerns/${c.slug}/`}>
              {c.name}
            </MegaLink>
          ))}
        </div>
      </MegaCol>
      <Link href="/concerns/" className="group relative col-span-4 overflow-hidden rounded-3xl bg-forest p-8 text-ivory">
        <p className="eyebrow !text-ivory/60">Skin consult</p>
        <p className="mt-3 font-display text-3xl leading-tight">
          Not sure where to start?
          <br />
          <em className="text-sage">Shop by concern.</em>
        </p>
        <span className="mt-8 inline-flex items-center gap-2 text-sm">
          Find your routine <ArrowRight size={15} className="transition group-hover:translate-x-1" />
        </span>
        <div className="absolute -right-10 -bottom-16 h-56 w-56 rounded-full border border-ivory/15" />
        <div className="absolute -right-2 -bottom-8 h-40 w-40 rounded-full border border-ivory/15" />
      </Link>
    </div>
  );
}

function BrandsMega() {
  return (
    <div className="container-lux grid grid-cols-12 gap-10 py-10">
      <div className="col-span-8 grid grid-cols-2 gap-x-10 gap-y-1">
        {brands.map((b) => (
          <Link key={b.slug} href={`/brands/${b.slug}/`} className="group flex items-center justify-between border-b border-line/70 py-3">
            <span className="font-display text-xl">{b.name}</span>
            <span className="font-mono text-[10px] tracking-widest text-stone uppercase transition group-hover:text-ink">{b.origin.split(",").pop()}</span>
          </Link>
        ))}
      </div>
      <div className="col-span-4 flex flex-col justify-between rounded-3xl bg-bone p-8">
        <p className="font-display text-2xl leading-snug">Ten independent houses, each chosen for what they do best.</p>
        <Link href="/brands/" className="btn-outline mt-6 self-start">
          Brand directory <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}

function MegaCol({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="eyebrow mb-4">{title}</p>
      <div className="flex flex-col">{children}</div>
    </div>
  );
}

function MegaLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="py-1.5 text-[15px] text-ink/80 transition hover:translate-x-1 hover:text-ink">
      {children}
    </Link>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [section, setSection] = useState<string | null>("audience");
  const groups: { key: string; title: string; links: { href: string; label: string }[] }[] = [
    { key: "audience", title: "Shop by audience", links: [...audiences.map((a) => ({ href: `/${a.slug}/`, label: a.name })), { href: "/shop/", label: "Shop everything" }] },
    { key: "category", title: "Categories", links: productTypes.map((t) => ({ href: `/shop/?type=${t.slug}`, label: t.name })) },
    { key: "concern", title: "Skin concerns", links: concerns.map((c) => ({ href: `/concerns/${c.slug}/`, label: c.name })) },
    { key: "brands", title: "Brands", links: [...brands.map((b) => ({ href: `/brands/${b.slug}/`, label: b.name })), { href: "/brands/", label: "All brands" }] },
  ];
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink/40" onClick={onClose} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col overflow-y-auto bg-ivory"
          >
            <div className="flex h-16 items-center justify-between px-5">
              <span className="font-display text-3xl">
                Sève<span className="text-clay">.</span>
              </span>
              <button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full hover:bg-bone" aria-label="Close menu" autoFocus>
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 px-5 pb-10">
              {groups.map((g) => (
                <div key={g.key} className="border-b border-line">
                  <button className="flex w-full items-center justify-between py-4 text-left font-display text-2xl" onClick={() => setSection(section === g.key ? null : g.key)} aria-expanded={section === g.key}>
                    {g.title}
                    <span className="font-mono text-sm text-stone">{section === g.key ? "−" : "+"}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {section === g.key && (
                      <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                        <div className="flex flex-col pb-4">
                          {g.links.map((l) => (
                            <Link key={l.href} href={l.href} onClick={onClose} className="py-2 text-ink/80">
                              {l.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <div className="mt-6 flex flex-col gap-3 text-sm">
                {[
                  ["/shop/?sale=1", "Offers"],
                  ["/about/", "About the atelier"],
                  ["/wishlist/", "Wishlist"],
                  ["/contact/", "Contact"],
                  ["/faq/", "FAQ"],
                ].map(([href, label]) => (
                  <Link key={href} href={href} onClick={onClose} className="text-stone hover:text-ink">
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
