"use client";
import { useState } from "react";
import { z } from "zod";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/format";

const schema = z.string().trim().email("Enter a valid email address.");

export function Newsletter({ dark }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (done)
    return (
      <p className={cn("flex items-center gap-2 text-sm", dark ? "text-sage" : "text-forest")} role="status">
        <Check size={16} /> You&apos;re on the list. Watch your inbox for 10% off.
      </p>
    );

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const r = schema.safeParse(email);
        if (!r.success) return setError(r.error.issues[0].message);
        setError(null);
        setDone(true);
      }}
    >
      <div className={cn("flex items-center rounded-full border p-1.5 pl-5 transition", dark ? "border-ivory/20 focus-within:border-ivory/60" : "border-ink/20 focus-within:border-ink")}>
        <label htmlFor={dark ? "nl-footer" : "nl-home"} className="sr-only">
          Email address
        </label>
        <input
          id={dark ? "nl-footer" : "nl-home"}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          aria-invalid={!!error}
          aria-describedby={error ? "nl-error" : undefined}
          className={cn("min-w-0 flex-1 bg-transparent text-sm outline-none", dark ? "placeholder:text-ivory/40" : "placeholder:text-stone")}
        />
        <button type="submit" className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-full transition", dark ? "bg-ivory text-deep hover:bg-sage" : "bg-forest text-ivory hover:bg-deep")} aria-label="Subscribe">
          <ArrowRight size={16} />
        </button>
      </div>
      {error && (
        <p id="nl-error" className={cn("mt-2 pl-5 text-xs", dark ? "text-[#e9b39c]" : "text-clay")} role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
