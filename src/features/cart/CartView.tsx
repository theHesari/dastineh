"use client";
import { useEffect, useState } from "react";
import { copy } from "@/copy";
import { loadCartWorks } from "./actions";
import { cart } from "./store";
import { useCart } from "./useCart";
import { formatToman } from "@/lib/money";
import type { Listing } from "@/types/listing";
import { Alert } from "@/components/Alert/Alert";
import { Button } from "@/components/Button/Button";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { CartGroup } from "./CartGroup";
import styles from "./CartView.module.css";

// F-08: lines grouped by artist with fresh server prices; vanished works are dropped with a note.
export function CartView() {
  const lines = useCart();
  const [works, setWorks] = useState<Listing[] | null>(null);
  const [dropped, setDropped] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const key = lines.map((l) => l.id).join(",");

  useEffect(() => {
    if (!key) return;
    let live = true;
    loadCartWorks(key.split(",")).then((found) => {
      if (!live) return;
      const missing = key.split(",").filter((id) => !found.some((w) => w.id === id));
      missing.forEach(cart.remove);
      if (missing.length) setDropped(true);
      setWorks(found);
      setFailed(false);
    }).catch(() => live && setFailed(true));
    return () => { live = false; };
  }, [key, attempt]);

  const c = copy.cart;
  if (!lines.length) {
    return <EmptyState text={c.empty} actions={<Button variant="outline" href="/shop">{c.browse}</Button>} />;
  }
  if (failed && !works) {
    return (
      <div role="alert" className={styles.failed}>
        <p>{c.loadFailed}</p>
        <Button variant="outline" onClick={() => setAttempt((n) => n + 1)}>{c.retry}</Button>
      </div>
    );
  }
  if (!works) return <div aria-busy="true" style={{ minHeight: 240 }} />;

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
