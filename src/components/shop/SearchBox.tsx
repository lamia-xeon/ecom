"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

export function SearchBox() {
  const sp = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(sp.get("q") ?? "");
  useEffect(() => setQ(sp.get("q") ?? ""), [sp]);

  // Live-update the URL as the user types; filters are preserved.
  useEffect(() => {
    const t = setTimeout(() => {
      if ((sp.get("q") ?? "") === q.trim()) return;
      const p = new URLSearchParams(sp.toString());
      if (q.trim()) p.set("q", q.trim());
      else p.delete("q");
      router.replace(`/search/?${p.toString()}`, { scroll: false });
    }, 250);
    return () => clearTimeout(t);
  }, [q]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <form role="search" onSubmit={(e) => e.preventDefault()} className="flex max-w-2xl items-center gap-3 border-b-2 border-ink pb-3">
      <Search size={22} strokeWidth={1.5} />
      <label htmlFor="search-page" className="sr-only">
        Search products
      </label>
      <input
        id="search-page"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Try “retinal”, “Kumo Ritual” or “baby lotion”"
        className="flex-1 bg-transparent font-display text-3xl outline-none placeholder:text-stone/50"
        autoFocus
      />
    </form>
  );
}
