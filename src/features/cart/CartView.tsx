"use client";
import { Alert } from "@/components/Alert/Alert";
import { Button } from "@/components/Button/Button";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/money";
import { CartLine } from "./CartLine";
import { useCartRows } from "./useCartRows";

// F-08 (DESIGN-SYSTEM v2 basket): the lines on 8 columns between sand hairlines, the summary on the last 4 with the one
// primary; one clean list with fresh server prices; vanished works are dropped with a note.
export function CartView() {
  const { lines, rows, total, count, dropped, limited, query } = useCartRows();
  const c = copy.cart;
  if (!lines.length) {
    return <EmptyState illustration="unboxing" text={c.empty} actions={<Button variant="text" icon="arrow" href="/shop">{c.browse}</Button>} />;
  }
  if (query.isError && !query.data) {
    return (
      <div role="alert" className="grid justify-items-start gap-4 bg-warning-bg p-6 text-warning">
        <p>{c.loadFailed}</p>
        <Button variant="outline" onClick={() => query.refetch()}>{c.retry}</Button>
      </div>
    );
  }
  if (!query.data) return <div aria-busy="true" style={{ minHeight: 240 }} />;
  return (
    <div className="grid items-start gap-8 text-start md:grid-cols-12 md:gap-x-(--gutter)">
      <div className="grid gap-6 md:col-span-8">
        {(dropped || limited) && (
          <div className="grid gap-4">
            {dropped && <Alert tone="warning" title={c.unavailable} />}
            {limited && <Alert tone="warning" title={c.limited} />}
          </div>
        )}
        <ul className="m-0 grid list-none border-t border-sand p-0">
          {rows.map(({ work, qty }) => <CartLine key={work.id} work={work} qty={qty} />)}
        </ul>
      </div>
      <div className="grid justify-items-start gap-4 border-t-2 border-ink pt-4 md:sticky md:top-8 md:[grid-column:9/span_4]">
        <p className="text-caption leading-[1.6] text-stone">{c.count(toPersianDigits(count))}</p>
        <p className="text-lead leading-[1.6] font-semibold tabular-nums">
          <span className="block text-small leading-[1.7] font-normal text-stone">{c.total}</span>
          <bdi data-testid="cart-total">{formatToman(total)} <small className="ms-1 text-caption font-normal text-stone">{copy.common.toman}</small></bdi>
        </p>
        <Button href="/checkout">{c.continue}</Button>
      </div>
    </div>
  );
}
