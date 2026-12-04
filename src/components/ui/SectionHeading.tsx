import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  href,
  cta = "View all",
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  href?: string;
  cta?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 className="text-4xl leading-[1.02] md:text-6xl">{title}</h2>
        {children && <div className="mt-5 max-w-lg text-stone">{children}</div>}
      </div>
      {href && (
        <Link href={href} className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium">
          <span className="link-underline">{cta}</span>
          <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
