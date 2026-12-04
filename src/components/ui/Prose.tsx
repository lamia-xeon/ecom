import type { ReactNode } from "react";
import { PageHeader } from "./PageHeader";

export function LegalPage({ title, eyebrow, updated, sections }: { title: string; eyebrow: string; updated?: string; sections: { h: string; p: ReactNode }[] }) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} crumbs={[{ label: "Home", href: "/" }, { label: title }]}>
        {updated && <span className="text-sm">Last updated {updated}</span>}
      </PageHeader>
      <div className="container-lux grid gap-12 lg:grid-cols-12">
        <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
          <ol className="sticky top-28 space-y-2 text-sm text-stone">
            {sections.map((s, i) => (
              <li key={s.h}>
                <a href={`#s${i}`} className="hover:text-ink">
                  {String(i + 1).padStart(2, "0")} · {s.h}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-2xl space-y-12 lg:col-span-8">
          {sections.map((s, i) => (
            <section key={s.h} id={`s${i}`} className="scroll-mt-28">
              <h2 className="text-3xl">{s.h}</h2>
              <div className="mt-4 space-y-4 leading-relaxed text-ink/80">{s.p}</div>
            </section>
          ))}
          <p className="rounded-2xl bg-bone p-5 text-sm text-stone">This is a demonstration storefront. Policies are placeholders and should be reviewed by a qualified professional before launch.</p>
        </div>
      </div>
    </>
  );
}
