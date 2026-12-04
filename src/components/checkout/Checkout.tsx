"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cloneElement, useEffect, useState } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronLeft, Lock, ShoppingBag } from "lucide-react";
import { checkoutSchema, crossFieldIssues, stepFields, cities, paymentMethods, type CheckoutValues } from "@/lib/checkout";
import { deliveryMethods, computeTotals } from "@/lib/pricing";
import { useCart, resolveLines } from "@/store/cart";
import { useOrder } from "@/store/order";
import { useMounted } from "@/lib/hooks";
import { formatPrice, cn } from "@/lib/format";
import { ProductVisual } from "@/components/product/ProductVisual";
import { CouponField, TotalsTable } from "@/components/cart/CartSummary";

const steps = ["Contact", "Address", "Delivery", "Payment", "Review"];

export function Checkout() {
  const mounted = useMounted();
  const router = useRouter();
  const rawLines = useCart((s) => s.lines);
  const coupon = useCart((s) => s.coupon);
  const clear = useCart((s) => s.clear);
  const setLast = useOrder((s) => s.setLast);
  const lines = resolveLines(rawLines);
  const [step, setStep] = useState(0);
  const [placing, setPlacing] = useState(false);

  const form = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "onTouched",
    defaultValues: { fullName: "", email: "", phone: "", address: "", area: "", city: "Dhaka", postcode: "", notes: "", delivery: "standard-dhaka", payment: "cod", wallet: "", cardName: "", cardNumber: "", cardExpiry: "", cardCvc: "", agree: false },
  });
  const { register, watch, setValue, trigger, setError, clearErrors, formState, getValues } = form;
  const errors = formState.errors;
  const city = watch("city");
  const delivery = watch("delivery");
  const payment = watch("payment");

  // Keep delivery valid for the chosen city.
  useEffect(() => {
    const d = getValues("delivery");
    if (city === "Dhaka" && d === "standard-outside") setValue("delivery", "standard-dhaka");
    if (city !== "Dhaka" && d !== "standard-outside") setValue("delivery", "standard-outside");
  }, [city, getValues, setValue]);

  const totals = computeTotals(lines, coupon, delivery);

  const validateStep = async (s: number) => {
    const fields = stepFields[s] as FieldPath<CheckoutValues>[];
    const crossOnly: FieldPath<CheckoutValues>[] = ["wallet", "cardName", "cardNumber", "cardExpiry", "cardCvc"];
    // Field-level rules via the resolver; cross-field rules run separately because
    // Zod skips the object refine while later steps are still empty.
    const ok = await trigger(fields.filter((f) => !crossOnly.includes(f)));
    clearErrors(fields.filter((f) => crossOnly.includes(f)));
    const cross = crossFieldIssues(getValues()).filter((i) => fields.includes(i.path));
    cross.forEach((i) => setError(i.path, { message: i.message }));
    return ok && cross.length === 0;
  };

  const next = async () => {
    if (await validateStep(step)) {
      setStep((s) => Math.min(steps.length - 1, s + 1));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const onSubmit = form.handleSubmit(async (v) => {
    setPlacing(true);
    await new Promise((r) => setTimeout(r, 900)); // simulated processing
    const id = `SV-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    setLast({
      id,
      placedAt: new Date().toISOString(),
      name: v.fullName,
      email: v.email,
      phone: v.phone,
      address: `${v.address}, ${v.area}`,
      city: `${v.city} ${v.postcode}`,
      delivery: deliveryMethods.find((d) => d.id === v.delivery)!.label,
      payment: paymentMethods.find((p) => p.id === v.payment)!.label,
      lines: rawLines,
      totals,
    });
    clear();
    router.push("/order-confirmation/");
  });

  if (!mounted) return <div className="container-lux h-[60vh]" aria-busy />;

  if (lines.length === 0)
    return (
      <div className="container-lux flex flex-col items-center py-24 text-center">
        <ShoppingBag size={36} strokeWidth={1.2} />
        <h1 className="mt-6 text-4xl">Your bag is empty</h1>
        <p className="mt-3 text-stone">Add something you love, then come back to check out.</p>
        <Link href="/shop/" className="btn-primary mt-8">
          Continue shopping
        </Link>
      </div>
    );

  return (
    <div className="container-lux grid gap-12 pt-8 pb-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7">
        <h1 className="text-5xl md:text-6xl">Checkout</h1>
        <p className="mt-2 flex items-center gap-2 text-xs text-stone">
          <Lock size={12} /> Demonstration checkout. No payment is taken and nothing leaves your browser.
        </p>

        <ol className="mt-10 flex items-center gap-2" aria-label="Checkout progress">
          {steps.map((s, i) => (
            <li key={s} className="flex flex-1 items-center gap-2">
              <button
                type="button"
                disabled={i > step}
                onClick={() => i < step && setStep(i)}
                aria-current={i === step ? "step" : undefined}
                className={cn("flex items-center gap-2 text-xs whitespace-nowrap", i <= step ? "text-ink" : "text-stone/60")}
              >
                <span className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[11px] transition", i < step ? "border-forest bg-forest text-ivory" : i === step ? "border-ink" : "border-line")}>
                  {i < step ? <Check size={13} /> : i + 1}
                </span>
                <span className="hidden sm:inline">{s}</span>
              </button>
              {i < steps.length - 1 && <span className={cn("h-px flex-1", i < step ? "bg-forest" : "bg-line")} />}
            </li>
          ))}
        </ol>

        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (step < steps.length - 1) next();
            else onSubmit();
          }}
          className="mt-10"
        >
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              {step === 0 && (
                <Fieldset title="Contact information">
                  <Field label="Full name" error={errors.fullName?.message} id="fullName">
                    <input id="fullName" autoComplete="name" className="field" {...register("fullName")} />
                  </Field>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Email" error={errors.email?.message} id="email">
                      <input id="email" type="email" autoComplete="email" className="field" {...register("email")} />
                    </Field>
                    <Field label="Mobile number" error={errors.phone?.message} id="phone" hint="For delivery updates">
                      <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" className="field" {...register("phone")} />
                    </Field>
                  </div>
                </Fieldset>
              )}

              {step === 1 && (
                <Fieldset title="Delivery address">
                  <Field label="House, road, block" error={errors.address?.message} id="address">
                    <input id="address" autoComplete="street-address" className="field" {...register("address")} />
                  </Field>
                  <div className="grid gap-5 sm:grid-cols-3">
                    <Field label="Area / thana" error={errors.area?.message} id="area">
                      <input id="area" autoComplete="address-level3" className="field" {...register("area")} />
                    </Field>
                    <Field label="City" error={errors.city?.message} id="city">
                      <select id="city" autoComplete="address-level2" className="field" {...register("city")}>
                        {cities.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Postcode" error={errors.postcode?.message} id="postcode">
                      <input id="postcode" inputMode="numeric" autoComplete="postal-code" maxLength={4} className="field" {...register("postcode")} />
                    </Field>
                  </div>
                  <Field label="Delivery notes (optional)" error={errors.notes?.message} id="notes">
                    <textarea id="notes" rows={3} className="field resize-none" placeholder="Landmark, gate code, preferred time…" {...register("notes")} />
                  </Field>
                </Fieldset>
              )}

              {step === 2 && (
                <Fieldset title="Delivery method">
                  <div role="radiogroup" aria-label="Delivery method" className="space-y-3">
                    {deliveryMethods.map((d) => {
                      const disabled = city === "Dhaka" ? d.id === "standard-outside" : d.id !== "standard-outside";
                      const t = computeTotals(lines, coupon, d.id);
                      return (
                        <Choice key={d.id} name="delivery" value={d.id} checked={delivery === d.id} disabled={disabled} onChange={() => setValue("delivery", d.id, { shouldValidate: true })}>
                          <div className="flex flex-1 items-center justify-between gap-4">
                            <div>
                              <p className="font-medium">{d.label}</p>
                              <p className="text-xs text-stone">{disabled ? (city === "Dhaka" ? "Not needed for Dhaka addresses" : "Dhaka addresses only") : d.eta}</p>
                            </div>
                            <p className="text-sm tabular-nums">{t.delivery === 0 && !disabled ? "Free" : formatPrice(d.fee)}</p>
                          </div>
                        </Choice>
                      );
                    })}
                  </div>
                  {errors.delivery && <p className="text-xs text-clay" role="alert">{errors.delivery.message}</p>}
                </Fieldset>
              )}

              {step === 3 && (
                <Fieldset title="Payment">
                  <div role="radiogroup" aria-label="Payment method" className="space-y-3">
                    {paymentMethods.map((p) => (
                      <Choice key={p.id} name="payment" value={p.id} checked={payment === p.id} onChange={() => setValue("payment", p.id)}>
                        <div className="flex-1">
                          <p className="font-medium">{p.label}</p>
                          <p className="text-xs text-stone">{p.note}</p>
                        </div>
                        <PayMark id={p.id} />
                      </Choice>
                    ))}
                  </div>
                  {(payment === "bkash" || payment === "nagad") && (
                    <Field label={`${payment === "bkash" ? "bKash" : "Nagad"} account number`} error={errors.wallet?.message} id="wallet">
                      <input id="wallet" type="tel" inputMode="tel" placeholder="01XXXXXXXXX" className="field" {...register("wallet")} />
                    </Field>
                  )}
                  {payment === "card" && (
                    <div className="space-y-5 rounded-2xl border border-line p-5">
                      <p className="text-xs text-stone">Demo only: use a test number such as 4242 4242 4242 4242. Card details are validated in the browser and never stored.</p>
                      <Field label="Name on card" error={errors.cardName?.message} id="cardName">
                        <input id="cardName" autoComplete="cc-name" className="field" {...register("cardName")} />
                      </Field>
                      <Field label="Card number" error={errors.cardNumber?.message} id="cardNumber">
                        <input
                          id="cardNumber"
                          inputMode="numeric"
                          autoComplete="cc-number"
                          className="field font-mono"
                          {...register("cardNumber", {
                            onChange: (e) => setValue("cardNumber", e.target.value.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim()),
                          })}
                        />
                      </Field>
                      <div className="grid grid-cols-2 gap-5">
                        <Field label="Expiry (MM/YY)" error={errors.cardExpiry?.message} id="cardExpiry">
                          <input
                            id="cardExpiry"
                            inputMode="numeric"
                            autoComplete="cc-exp"
                            placeholder="MM/YY"
                            className="field font-mono"
                            {...register("cardExpiry", {
                              onChange: (e) => {
                                const d = e.target.value.replace(/\D/g, "").slice(0, 4);
                                setValue("cardExpiry", d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d);
                              },
                            })}
                          />
                        </Field>
                        <Field label="CVC" error={errors.cardCvc?.message} id="cardCvc">
                          <input id="cardCvc" inputMode="numeric" autoComplete="cc-csc" maxLength={4} className="field font-mono" {...register("cardCvc")} />
                        </Field>
                      </div>
                    </div>
                  )}
                </Fieldset>
              )}

              {step === 4 && <Review values={getValues()} onEdit={setStep} register={register} agreeError={errors.agree?.message} />}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
            {step > 0 ? (
              <button type="button" className="btn-ghost" onClick={() => setStep(step - 1)}>
                <ChevronLeft size={16} /> Back
              </button>
            ) : (
              <Link href="/cart/" className="btn-ghost">
                <ChevronLeft size={16} /> Back to bag
              </Link>
            )}
            <button type="submit" className="btn-primary min-w-[200px]" disabled={placing}>
              {step < steps.length - 1 ? `Continue to ${steps[step + 1].toLowerCase()}` : placing ? "Placing order…" : `Place order · ${formatPrice(totals.total)}`}
            </button>
          </div>
        </form>
      </div>

      <aside className="lg:col-span-5" aria-label="Order summary">
        <div className="rounded-[28px] bg-bone/60 p-6 md:p-8 lg:sticky lg:top-28">
          <h2 className="text-2xl">Order summary</h2>
          <ul className="mt-6 max-h-[320px] divide-y divide-line overflow-y-auto pr-1">
            {lines.map((l) => (
              <li key={l.variantId} className="flex items-center gap-4 py-3">
                <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-bone">
                  <ProductVisual product={l.product} />
                  <span className="absolute -top-0 -right-0 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[10px] text-ivory">{l.qty}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{l.product.name}</p>
                  <p className="text-xs text-stone">{l.variant.label}</p>
                </div>
                <p className="text-sm tabular-nums">{formatPrice(l.price * l.qty)}</p>
              </li>
            ))}
          </ul>
          <div className="my-6">
            <CouponField />
          </div>
          <TotalsTable lines={lines} method={delivery} />
        </div>
      </aside>
    </div>
  );
}

function Fieldset({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-5">
      <legend className="mb-6 font-display text-3xl">{title}</legend>
      {children}
    </fieldset>
  );
}

function Field({ label, error, id, hint, children }: { label: string; error?: string; id: string; hint?: string; children: React.ReactElement<Record<string, unknown>> }) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        {hint && (
          <span id={`${id}-hint`} className="text-xs text-stone">
            {hint}
          </span>
        )}
      </div>
      <div className={cn(error && "[&_.field]:border-clay")}>{cloneElement(children, { "aria-invalid": !!error, "aria-describedby": describedBy })}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-clay" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function Choice({ name, value, checked, disabled, onChange, children }: { name: string; value: string; checked: boolean; disabled?: boolean; onChange: () => void; children: React.ReactNode }) {
  return (
    <label className={cn("flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-forest", checked ? "border-ink bg-white/70" : "border-line hover:border-ink/40", disabled && "cursor-not-allowed opacity-45")}>
      <input type="radio" name={name} value={value} checked={checked} disabled={disabled} onChange={onChange} className="sr-only" />
      <span className={cn("grid h-5 w-5 shrink-0 place-items-center rounded-full border", checked ? "border-forest" : "border-ink/30")}>{checked && <span className="h-2.5 w-2.5 rounded-full bg-forest" />}</span>
      {children}
    </label>
  );
}

function PayMark({ id }: { id: string }) {
  const style: Record<string, string> = {
    cod: "bg-bone text-ink",
    bkash: "bg-[#e2136e] text-white",
    nagad: "bg-[#ec1c24] text-white",
    card: "bg-ink text-ivory",
  };
  const text: Record<string, string> = { cod: "৳ COD", bkash: "bKash", nagad: "Nagad", card: "VISA · MC" };
  return <span className={cn("rounded-md px-2.5 py-1 font-mono text-[10px] font-medium tracking-wide", style[id])}>{text[id]}</span>;
}

function Review({
  values,
  onEdit,
  register,
  agreeError,
}: {
  values: CheckoutValues;
  onEdit: (s: number) => void;
  register: ReturnType<typeof useForm<CheckoutValues>>["register"];
  agreeError?: string;
}) {
  const payment = paymentMethods.find((p) => p.id === values.payment)!;
  const rows: { title: string; step: number; body: React.ReactNode }[] = [
    { title: "Contact", step: 0, body: <>{values.fullName}<br />{values.email} · {values.phone}</> },
    { title: "Ship to", step: 1, body: <>{values.address}, {values.area}<br />{values.city} {values.postcode}{values.notes && <><br /><span className="text-stone">“{values.notes}”</span></>}</> },
    { title: "Delivery", step: 2, body: deliveryMethods.find((d) => d.id === values.delivery)?.label },
    { title: "Payment", step: 3, body: <>{payment.label}{values.payment === "card" && values.cardNumber && <> ending {values.cardNumber.replace(/\D/g, "").slice(-4)}</>}</> },
  ];
  return (
    <div>
      <h2 className="mb-6 font-display text-3xl">Review your order</h2>
      <dl className="divide-y divide-line rounded-2xl border border-line">
        {rows.map((r) => (
          <div key={r.title} className="flex items-start gap-4 p-5">
            <dt className="w-24 shrink-0 text-xs text-stone">{r.title}</dt>
            <dd className="flex-1 text-sm">{r.body}</dd>
            <button type="button" className="text-xs underline underline-offset-4" onClick={() => onEdit(r.step)}>
              Edit
            </button>
          </div>
        ))}
      </dl>
      <label className="mt-6 flex items-start gap-3 text-sm">
        <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[var(--color-forest)]" {...register("agree")} aria-invalid={!!agreeError} />
        <span>
          I agree to the{" "}
          <Link href="/terms/" className="underline" target="_blank">
            terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy/" className="underline" target="_blank">
            privacy policy
          </Link>
          .
        </span>
      </label>
      {agreeError && (
        <p className="mt-2 text-xs text-clay" role="alert">
          {agreeError}
        </p>
      )}
    </div>
  );
}
