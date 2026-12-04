"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Enter a valid email address."),
  topic: z.enum(["order", "product", "brand", "other"]),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters).").max(1000),
});
type Values = z.infer<typeof schema>;

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { topic: "order" } });

  if (sent)
    return (
      <div className="rounded-[24px] bg-sage-light p-8" role="status">
        <Check className="text-forest" />
        <p className="mt-4 font-display text-2xl">Thanks, message received.</p>
        <p className="mt-2 text-stone">We reply within one working day. (Demonstration form: nothing was sent.)</p>
      </div>
    );

  return (
    <form noValidate onSubmit={handleSubmit(async () => { await new Promise((r) => setTimeout(r, 500)); setSent(true); })} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <F label="Name" id="c-name" error={errors.name?.message}><input id="c-name" className="field" autoComplete="name" {...register("name")} /></F>
        <F label="Email" id="c-email" error={errors.email?.message}><input id="c-email" type="email" className="field" autoComplete="email" {...register("email")} /></F>
      </div>
      <F label="Topic" id="c-topic">
        <select id="c-topic" className="field" {...register("topic")}>
          <option value="order">An existing order</option>
          <option value="product">Product advice</option>
          <option value="brand">Brand partnerships</option>
          <option value="other">Something else</option>
        </select>
      </F>
      <F label="Message" id="c-msg" error={errors.message?.message}><textarea id="c-msg" rows={5} className="field resize-none" {...register("message")} /></F>
      <button className="btn-primary" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send message"}</button>
    </form>
  );
}

function F({ label, id, error, children }: { label: string; id: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-xs text-clay" role="alert">{error}</p>}
    </div>
  );
}
