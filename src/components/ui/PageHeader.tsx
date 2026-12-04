import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";

export function PageHeader({ eyebrow, title, children, crumbs }: { eyebrow?: string; title: ReactNode; children?: ReactNode; crumbs?: { label: string; href?: string }[] }) {
  return (
    <header className="container-lux pt-10 pb-10 md:pt-16 md:pb-14">
      {crumbs && <Breadcrumbs items={crumbs} />}
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h1 className="max-w-4xl text-5xl leading-[0.98] md:text-7xl">{title}</h1>
      {children && <div className="mt-6 max-w-2xl text-lg text-stone">{children}</div>}
    </header>
  );
}
