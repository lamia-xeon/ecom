"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/lib/types";
import { ProductVisual } from "./ProductVisual";
import { cn } from "@/lib/format";

const views = [
  { angle: 0, label: "Front" },
  { angle: -0.9, label: "Left" },
  { angle: 0.9, label: "Right" },
  { angle: 0.4, label: "Detail", zoom: true },
];

export function Gallery({ product }: { product: Product }) {
  const [i, setI] = useState(0);
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null);
  const v = views[i];
  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      <div className="flex gap-3 md:flex-col" role="tablist" aria-label="Product images">
        {views.map((view, k) => (
          <button
            key={view.label}
            role="tab"
            aria-selected={k === i}
            aria-label={`${view.label} view`}
            onClick={() => setI(k)}
            className={cn("h-20 w-16 overflow-hidden rounded-xl border-2 bg-bone transition md:h-24 md:w-20", k === i ? "border-ink" : "border-transparent opacity-70 hover:opacity-100")}
          >
            <div className={cn("h-full w-full", view.zoom && "scale-[1.8]")}>
              <ProductVisual product={product} angle={view.angle} />
            </div>
          </button>
        ))}
      </div>
      <div
        className="relative aspect-[4/5] flex-1 cursor-zoom-in overflow-hidden rounded-[28px] bg-bone"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setOrigin({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onMouseLeave={() => setOrigin(null)}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <div
              className="h-full w-full transition-transform duration-300 ease-out"
              style={{
                transform: origin ? "scale(1.6)" : v.zoom ? "scale(1.8)" : "scale(1)",
                transformOrigin: origin ? `${origin.x}% ${origin.y}%` : "50% 55%",
              }}
            >
              <ProductVisual product={product} angle={v.angle} />
            </div>
          </motion.div>
        </AnimatePresence>
        <span className="absolute bottom-4 left-4 rounded-full bg-ivory/80 px-3 py-1 font-mono text-[10px] tracking-widest uppercase backdrop-blur">
          {String(i + 1).padStart(2, "0")} / {String(views.length).padStart(2, "0")} · {v.label}
        </span>
      </div>
    </div>
  );
}
