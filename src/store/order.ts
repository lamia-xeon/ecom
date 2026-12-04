"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "./cart";
import type { Totals } from "@/lib/pricing";

export interface PlacedOrder {
  id: string;
  placedAt: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  delivery: string;
  payment: string;
  lines: CartLine[];
  totals: Totals;
}

interface OrderState {
  last: PlacedOrder | null;
  setLast: (o: PlacedOrder) => void;
}

export const useOrder = create<OrderState>()(
  persist((set) => ({ last: null, setLast: (last) => set({ last }) }), { name: "seve-last-order", version: 1 }),
);
