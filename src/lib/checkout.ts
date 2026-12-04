import { z } from "zod";

export const cities = ["Dhaka", "Chattogram", "Sylhet", "Khulna", "Rajshahi", "Barishal", "Rangpur", "Mymensingh", "Cumilla", "Gazipur", "Narayanganj"] as const;

export const paymentMethods = [
  { id: "cod", label: "Cash on delivery", note: "Pay in cash when your order arrives." },
  { id: "bkash", label: "bKash", note: "You'll be asked to approve the payment in the bKash app." },
  { id: "nagad", label: "Nagad", note: "You'll be asked to approve the payment in the Nagad app." },
  { id: "card", label: "Credit / debit card", note: "Visa, Mastercard and American Express." },
] as const;

export type PaymentId = (typeof paymentMethods)[number]["id"];

const bdPhone = /^(?:\+?88)?01[3-9]\d{8}$/;

export function luhn(num: string) {
  const digits = num.replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    let d = Number(digits[digits.length - 1 - i]);
    if (i % 2 === 1) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  return sum % 10 === 0;
}

export function expiryValid(v: string, now = new Date()) {
  const m = /^(0[1-9]|1[0-2])\s?\/\s?(\d{2})$/.exec(v.trim());
  if (!m) return false;
  const month = Number(m[1]);
  const year = 2000 + Number(m[2]);
  const end = new Date(year, month, 1); // first day of the following month
  return end > now;
}

const baseSchema = z.object({
    fullName: z.string().trim().min(2, "Please enter your full name."),
    email: z.string().trim().email("Enter a valid email address."),
    phone: z.string().trim().regex(bdPhone, "Enter a valid Bangladeshi mobile number, e.g. 01712345678."),
    address: z.string().trim().min(6, "Enter your house, road and area."),
    area: z.string().trim().min(2, "Enter your area or thana."),
    city: z.enum(cities, { message: "Choose a city." }),
    postcode: z.string().trim().regex(/^\d{4}$/, "Postcodes have 4 digits."),
    notes: z.string().max(240, "Keep notes under 240 characters.").optional(),
    delivery: z.enum(["standard-dhaka", "standard-outside", "express"]),
    payment: z.enum(["cod", "bkash", "nagad", "card"]),
    wallet: z.string().optional(),
    cardName: z.string().optional(),
    cardNumber: z.string().optional(),
    cardExpiry: z.string().optional(),
    cardCvc: z.string().optional(),
    agree: z.boolean().refine((v) => v, "Please accept the terms to place your order."),
});

export const checkoutSchema = baseSchema.superRefine((d, ctx) => {
  for (const issue of crossFieldIssues(d)) ctx.addIssue({ code: "custom", path: [issue.path], message: issue.message });
  });

type CrossInput = Pick<
  z.input<typeof baseSchema>,
  "city" | "delivery" | "payment" | "wallet" | "cardName" | "cardNumber" | "cardExpiry" | "cardCvc"
>;

/**
 * Rules that span several fields. Kept separate so the multi-step form can run them per step:
 * Zod skips object-level refinements while any field in the object is still invalid.
 */
export function crossFieldIssues(d: Partial<CrossInput>): { path: keyof CrossInput; message: string }[] {
  const out: { path: keyof CrossInput; message: string }[] = [];
  const insideDhaka = d.city === "Dhaka";
  if (d.city && d.delivery) {
    if (insideDhaka && d.delivery === "standard-outside") out.push({ path: "delivery", message: "Your address is inside Dhaka. Choose ‘Inside Dhaka’ or Express." });
    if (!insideDhaka && d.delivery !== "standard-outside") out.push({ path: "delivery", message: "Only ‘Outside Dhaka’ delivery is available for this city." });
  }
  if ((d.payment === "bkash" || d.payment === "nagad") && !bdPhone.test((d.wallet ?? "").trim()))
    out.push({ path: "wallet", message: "Enter the mobile number linked to your wallet." });
  if (d.payment === "card") {
    if (!d.cardName || d.cardName.trim().length < 2) out.push({ path: "cardName", message: "Enter the name on the card." });
    if (!luhn(d.cardNumber ?? "")) out.push({ path: "cardNumber", message: "Enter a valid card number." });
    if (!expiryValid(d.cardExpiry ?? "")) out.push({ path: "cardExpiry", message: "Use MM/YY and a future date." });
    if (!/^\d{3,4}$/.test(d.cardCvc ?? "")) out.push({ path: "cardCvc", message: "3 or 4 digits." });
  }
  return out;
}

export type CheckoutValues = z.infer<typeof checkoutSchema>;

export const stepFields: (keyof CheckoutValues)[][] = [
  ["fullName", "email", "phone"],
  ["address", "area", "city", "postcode", "notes"],
  ["delivery"],
  ["payment", "wallet", "cardName", "cardNumber", "cardExpiry", "cardCvc"],
  ["agree"],
];
