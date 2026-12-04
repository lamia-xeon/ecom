import { describe, expect, it } from "vitest";
import { checkoutSchema, crossFieldIssues, luhn, expiryValid } from "./checkout";

const valid = {
  fullName: "Ayesha Rahman",
  email: "ayesha@example.com",
  phone: "01712345678",
  address: "House 4, Road 2",
  area: "Banani",
  city: "Dhaka" as const,
  postcode: "1213",
  notes: "",
  delivery: "standard-dhaka" as const,
  payment: "cod" as const,
  agree: true,
};

describe("checkout validation", () => {
  it("accepts a complete cash-on-delivery order", () => {
    expect(checkoutSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects malformed phone numbers and postcodes", () => {
    const r = checkoutSchema.safeParse({ ...valid, phone: "12345", postcode: "12" });
    expect(r.success).toBe(false);
  });
  it("enforces delivery zones by city", () => {
    expect(crossFieldIssues({ city: "Sylhet", delivery: "express" })[0]?.path).toBe("delivery");
    expect(crossFieldIssues({ city: "Dhaka", delivery: "standard-outside" })[0]?.path).toBe("delivery");
    expect(crossFieldIssues({ city: "Dhaka", delivery: "express" })).toHaveLength(0);
  });
  it("requires a wallet number for bKash and Nagad", () => {
    expect(checkoutSchema.safeParse({ ...valid, payment: "bkash" }).success).toBe(false);
    expect(checkoutSchema.safeParse({ ...valid, payment: "nagad", wallet: "01812345678" }).success).toBe(true);
  });
  it("validates card fields", () => {
    const card = { ...valid, payment: "card" as const, cardName: "A R", cardNumber: "4242 4242 4242 4242", cardExpiry: "12/30", cardCvc: "123" };
    expect(checkoutSchema.safeParse(card).success).toBe(true);
    expect(checkoutSchema.safeParse({ ...card, cardNumber: "4242 4242 4242 4241" }).success).toBe(false);
  });
});

describe("card helpers", () => {
  it("luhn", () => {
    expect(luhn("4242424242424242")).toBe(true);
    expect(luhn("1234567812345678")).toBe(false);
  });
  it("expiry", () => {
    const now = new Date(2026, 11, 4);
    expect(expiryValid("12/26", now)).toBe(true);
    expect(expiryValid("11/26", now)).toBe(false);
    expect(expiryValid("13/30", now)).toBe(false);
  });
});
