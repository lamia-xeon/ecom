"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/hooks";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false, loading: () => <Placeholder /> });

function Placeholder() {
  return (
    <div className="flex h-full w-full items-end justify-center pb-[12%]" aria-hidden>
      <div className="h-[46%] w-[18%] animate-pulse rounded-[28px] bg-sage/30" />
    </div>
  );
}

/** Loads the WebGL hero only when WebGL is available; otherwise keeps the static composition. */
export function Hero3D() {
  const reduced = useReducedMotion();
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setOk(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setOk(false);
    }
  }, []);
  if (ok === null) return <Placeholder />;
  if (!ok) return null;
  return <HeroScene reduced={reduced} />;
}
