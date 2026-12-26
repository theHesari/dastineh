"use client";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { loadCartWorks } from "./actions";
import { cart } from "./store";
import { useCart } from "./useCart";

// Basket lines joined with fresh server prices (TanStack Query); works that vanished are dropped with a flag.
export function useCartRows() {
  const lines = useCart();
  const ids = lines.map((l) => l.id).sort();
  const [dropped, setDropped] = useState(false);
  const query = useQuery({
    queryKey: ["cart-works", ids],
    queryFn: async () => {
      const found = await loadCartWorks(ids);
      const missing = ids.filter((id) => !found.some((w) => w.id === id));
      missing.forEach(cart.remove);
      if (missing.length) setDropped(true);
      return found;
    },
    enabled: ids.length > 0,
    retryDelay: 300,
  });
  const works = query.data ?? [];
  const rows = lines.flatMap((l) => works.filter((w) => w.id === l.id).map((work) => ({ work, qty: l.qty })));
  const total = rows.reduce((sum, r) => sum + r.work.price * r.qty, 0);
  const count = rows.reduce((n, r) => n + r.qty, 0);
  return { lines, rows, total, count, dropped, query };
}
