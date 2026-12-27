"use client";
import { Alert } from "@/components/Alert/Alert";
import { Button } from "@/components/Button/Button";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/money";
import { CartLine } from "./CartLine";
import styles from "./CartView.module.css";
import { useCartRows } from "./useCartRows";

// F-08: one clean list with fresh server prices; vanished works are dropped with a note.
export function CartView() {
  const { lines, rows, total, count, dropped, limited, query } = useCartRows();
  const c = copy.cart;
  if (!lines.length) {
    return <EmptyState illustration="unboxing" text={c.empty} actions={<Button variant="text" icon="arrow" href="/shop">{c.browse}</Button>} />;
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
  return (
    <div className={styles.cart}>
      <div className={styles.main}>
        {(dropped || limited) && (
          <div className={styles.notes}>
            {dropped && <Alert tone="warning" title={c.unavailable} />}
            {limited && <Alert tone="warning" title={c.limited} />}
          </div>
        )}
        <ul className={styles.lines}>
          {rows.map(({ work, qty }) => <CartLine key={work.id} work={work} qty={qty} />)}
        </ul>
      </div>
      <div className={styles.summary}>
        <p className={styles.count}>{c.count(toPersianDigits(count))}</p>
        <p className={styles.total}>
          <span className={styles.totalLabel}>{c.total}</span>
          <bdi data-testid="cart-total">{formatToman(total)} <small>{copy.common.toman}</small></bdi>
        </p>
        <Button href="/checkout">{c.continue}</Button>
      </div>
    </div>
  );
}
