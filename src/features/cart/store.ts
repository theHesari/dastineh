// Browser-only cart (F-08): no account needed until checkout. Lines are { id, qty }, qty 1–99.
export type CartLine = { id: string; qty: number };

const KEY = "dastineh_cart";
const listeners = new Set<() => void>();
const EMPTY: CartLine[] = [];
let cache: { raw: string | null; lines: CartLine[] } = { raw: null, lines: EMPTY };

const parse = (raw: string | null): CartLine[] => {
  try {
    const v = JSON.parse(raw ?? "[]");
    return Array.isArray(v) ? v.filter((l) => typeof l?.id === "string" && Number.isInteger(l?.qty)) : [];
  } catch {
    return [];
  }
};

// Stable snapshot for useSyncExternalStore: same array until storage changes.
const read = (): CartLine[] => {
  if (typeof localStorage === "undefined") return EMPTY;
  const raw = localStorage.getItem(KEY);
  if (raw !== cache.raw) cache = { raw, lines: parse(raw) };
  return cache.lines;
};

const write = (lines: CartLine[]) => {
  localStorage.setItem(KEY, JSON.stringify(lines));
  listeners.forEach((l) => l());
};

const clamp = (n: number) => Math.min(99, Math.max(1, Math.floor(n) || 1));

export const cart = {
  read,
  serverSnapshot: () => EMPTY,
  add: (id: string) => {
    const lines = read();
    const found = lines.find((l) => l.id === id);
    write(found ? lines.map((l) => (l.id === id ? { ...l, qty: clamp(l.qty + 1) } : l)) : [...lines, { id, qty: 1 }]);
  },
  setQty: (id: string, qty: number) => write(read().map((l) => (l.id === id ? { ...l, qty: clamp(qty) } : l))),
  remove: (id: string) => write(read().filter((l) => l.id !== id)),
  clear: () => write([]),
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => e.key === KEY && listener();
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },
};
