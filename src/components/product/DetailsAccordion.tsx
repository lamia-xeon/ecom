"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/format";

export function DetailsAccordion({ items }: { items: { title: string; content: React.ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it, i) => (
        <div key={it.title}>
          <h3>
            <button className="flex w-full items-center justify-between py-5 text-left font-sans text-base font-medium tracking-normal" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} aria-controls={`acc-${i}`}>
              {it.title}
              <Plus size={18} className={cn("transition-transform duration-300", open === i && "rotate-45")} />
            </button>
          </h3>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div id={`acc-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                <div className="pb-6 text-sm leading-relaxed text-stone">{it.content}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
