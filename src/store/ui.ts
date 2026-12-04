"use client";
import { create } from "zustand";

interface Toast {
  id: number;
  message: string;
}

interface UIState {
  cartOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  toasts: Toast[];
  setCart: (open: boolean) => void;
  setSearch: (open: boolean) => void;
  setMenu: (open: boolean) => void;
  toast: (message: string) => void;
  dismiss: (id: number) => void;
}

let nextId = 1;

export const useUI = create<UIState>()((set) => ({
  cartOpen: false,
  searchOpen: false,
  menuOpen: false,
  toasts: [],
  setCart: (cartOpen) => set({ cartOpen, searchOpen: false, menuOpen: false }),
  setSearch: (searchOpen) => set({ searchOpen, cartOpen: false, menuOpen: false }),
  setMenu: (menuOpen) => set({ menuOpen }),
  toast: (message) => {
    const id = nextId++;
    set((s) => ({ toasts: [...s.toasts.slice(-2), { id, message }] }));
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })), 3200);
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));
