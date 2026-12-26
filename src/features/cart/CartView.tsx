"use client";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Alert } from "@/components/Alert/Alert";
import { Button } from "@/components/Button/Button";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { copy } from "@/copy";
import { formatToman } from "@/lib/money";
import { loadCartWorks } from "./actions";
import { CartGroup } from "./CartGroup";
import styles from "./CartView.module.css";
import { cart } from "./store";
import { useCart } from "./useCart";

// F-08: lines grouped by artist with fresh server prices (TanStack Query); vanished works are dropped with a note.
export function CartView() {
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

  const c = copy.cart;
  if (!lines.length) {
    return <EmptyState illustration="unboxing" text={c.empty} actions={<Button variant="ghost" icon="arrow" href="/shop">{c.browse}</Button>} />;
  }
  if (query.isError && !query.data) {
    return (
      <div role="alert" className={styles.failed}>
        <p>{c.loadFailed}</p>
        <Button variant="outline" onClick={() => query.refetch()}>{c.retry}</Button>
      </div>
    );
  }
  if (!query.data) return <div aria-busy="true" style={{ minHeight: 240 }} />;

  const works = query.data;
  const rows = lines.flatMap((l) => works.filter((w) => w.id === l.id).map((work) => ({ work, qty: l.qty })));
  const artists = [...new Map(rows.map((r) => [r.work.artist.id, r.work.artist])).values()];
  const total = rows.reduce((sum, r) => sum + r.work.price * r.qty, 0);

  return (
    <div className={styles.cart}>
      {dropped && <Alert tone="warning" title={c.unavailable} />}
      {artists.map((a) => <CartGroup key={a.id} artist={a} rows={rows.filter((r) => r.work.artist.id === a.id)} />)}
      <div className={styles.summary}>
        <p className={styles.total}>{c.total}: <bdi data-testid="cart-total">{formatToman(total)} {copy.common.toman}</bdi></p>
        <Button href="/checkout/unavailable">{c.continue}</Button>
      </div>
    </div>
  );
}
