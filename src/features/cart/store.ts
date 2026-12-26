import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

// Browser-only cart (F-08): no account needed until checkout. Lines are { id, qty }, qty 1–99.
export type CartLine = { id: string; qty: number };

type CartState = {
  lines: CartLine[];
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const clamp = (n: number) => Math.min(99, Math.max(1, Math.floor(n) || 1));

// Stored data is untrusted (old versions, edits): keep valid lines, merge duplicates, clamp quantities.
export function cleanLines(raw: unknown): CartLine[] {
  const merged = new Map<string, number>();
  for (const l of Array.isArray(raw) ? raw : []) {
    if (typeof l?.id === "string" && Number.isFinite(l?.qty)) merged.set(l.id, (merged.get(l.id) ?? 0) + clamp(l.qty));
  }
  return [...merged].map(([id, qty]) => ({ id, qty: clamp(qty) }));
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (id, qty = 1) =>
        set(({ lines }) => ({
          lines: lines.some((l) => l.id === id) ? lines.map((l) => (l.id === id ? { ...l, qty: clamp(l.qty + qty) } : l)) : [...lines, { id, qty: clamp(qty) }],
        })),
      setQty: (id, qty) => set(({ lines }) => ({ lines: lines.map((l) => (l.id === id ? { ...l, qty: clamp(qty) } : l)) })),
      remove: (id) => set(({ lines }) => ({ lines: lines.filter((l) => l.id !== id) })),
      clear: () => set({ lines: [] }),
    }),
    {
      name: "dastineh_cart",
      storage: createJSONStorage(() => localStorage),
      partialize: ({ lines }) => ({ lines }),
      merge: (persisted, current) => ({ ...current, lines: cleanLines((persisted as { lines?: unknown } | undefined)?.lines) }),
      skipHydration: true, // rehydrated after mount (Providers) so server and first client render match
    },
  ),
);

// Imperative API for event handlers.
export const cart = {
  read: () => useCartStore.getState().lines,
  add: (id: string, qty = 1) => useCartStore.getState().add(id, qty),
  setQty: (id: string, qty: number) => useCartStore.getState().setQty(id, qty),
  remove: (id: string) => useCartStore.getState().remove(id),
  clear: () => useCartStore.getState().clear(),
};
