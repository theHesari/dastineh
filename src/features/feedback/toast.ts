import { create } from "zustand";

// Short confirmations after an action (owner, 2026-12-26). Never the only place an error is shown.
export type Toast = { id: number; text: string };

type ToastState = { toasts: Toast[]; push: (text: string) => void; dismiss: (id: number) => void };

let next = 1;
export const TOAST_MS = 4000;

export const useToastStore = create<ToastState>()((set, get) => ({
  toasts: [],
  push: (text) => {
    const id = next++;
    set(({ toasts }) => ({ toasts: [...toasts.slice(-2), { id, text }] })); // at most three on screen
    setTimeout(() => get().dismiss(id), TOAST_MS);
  },
  dismiss: (id) => set(({ toasts }) => ({ toasts: toasts.filter((t) => t.id !== id) })),
}));

export const toast = (text: string) => useToastStore.getState().push(text);
