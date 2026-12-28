"use client";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { Alert } from "@/components/Alert/Alert";
import { Button } from "@/components/Button/Button";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { copy } from "@/copy";
import { useCartRows } from "@/features/cart/useCartRows";
import { confirmAction } from "@/features/feedback/confirm";
import { toast } from "@/features/feedback/toast";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/money";
import type { Address } from "@/types/address";
import { recordOrder, removeAddress } from "./actions";
import { AddressForm } from "./AddressForm";
import { AddressPicker } from "./AddressPicker";
import { cn } from "@/lib/utils";

// Two calm blocks: the delivery address on 7 columns, the order and the one primary «پرداخت» on the last 4 (the accent
// belongs to «پرداخت» alone, DESIGN-SYSTEM §1). Groups part with sand hairlines.
const block = "grid min-w-0 content-start justify-items-start gap-4 *:max-w-full [&>:is(ul,fieldset,form,p)]:w-full [&_h2]:font-sans [&_h2]:text-body [&_h2]:leading-[1.8] [&_h2]:font-semibold";
const note = "text-caption leading-[1.6] text-stone";

// F-09: pick (or add) a delivery address, check the order, confirm, then pay (payment-unavailable in v1).
export function CheckoutFlow({ initial }: { initial: Address[] }) {
  const router = useRouter();
  const { lines, rows, total, count, query } = useCartRows();
  const [addresses, setAddresses] = useState(initial);
  const [selected, setSelected] = useState<string | null>(initial[0]?.id ?? null);
  const [adding, setAdding] = useState(initial.length === 0);
  const [paying, setPaying] = useState(false);
  const c = copy.checkout;
  const t = copy.common.toman;

  const onSaved = useCallback((id: string, list: Address[]) => {
    setAddresses(list); setSelected(id); setAdding(false); toast(c.saved);
  }, [c.saved]);

  const onDelete = async (a: Address) => {
    if (!(await confirmAction({ title: c.deleteConfirm, body: [a.recipient, a.city].join(copy.common.listSeparator), confirm: c.delete }))) return;
    const list = await removeAddress(a.id);
    setAddresses(list);
    if (selected === a.id) setSelected(list[0]?.id ?? null);
    if (!list.length) setAdding(true);
    toast(c.deleted);
  };

  const chosen = addresses.find((a) => a.id === selected);
  const pay = async () => {
    if (!chosen) return;
    const body = c.payConfirmBody(chosen.recipient, [chosen.city, chosen.street].join(copy.common.listSeparator), formatToman(total));
    if (!(await confirmAction({ title: c.payConfirm, body, confirm: c.pay }))) return;
    // F-09.R12: only a recorded order goes on to payment; otherwise (sold out meanwhile, address gone) say so and stay.
    setPaying(true);
    if (await recordOrder(chosen.id, lines)) router.push("/checkout/unavailable");
    else { toast(c.orderFailed); query.refetch(); setPaying(false); }
  };

  if (!lines.length) {
    return <EmptyState illustration="unboxing" text={copy.cart.empty} actions={<Button variant="text" icon="arrow" href="/shop">{copy.cart.browse}</Button>} />;
  }
  return (
    <div className="grid items-start gap-(--stack) text-start md:grid-cols-12 md:gap-x-(--gutter)">
      <section className={cn(block, "md:col-span-7")} aria-labelledby="co-address">
        <h2 id="co-address">{c.addressTitle}</h2>
        {addresses.length > 0 && <AddressPicker addresses={addresses} selected={selected} onSelect={setSelected} onDelete={onDelete} />}
        {adding
          ? <AddressForm onSaved={onSaved} onCancel={addresses.length ? () => setAdding(false) : undefined} />
          : <Button variant="secondary" onClick={() => setAdding(true)}>{c.addNew}</Button>}
      </section>
      <section className={cn(block, "md:sticky md:top-8 md:border-t-2 md:border-ink md:pt-4 md:[grid-column:9/span_4]")} aria-labelledby="co-summary">
        <h2 id="co-summary">{c.summaryTitle}</h2>
        {query.data ? (
          <ul className="m-0 grid list-none gap-4 border-b border-sand p-0 pb-4 text-small leading-[1.7]">
            {rows.map(({ work, qty }) => (
              <li key={work.id} className="flex items-baseline justify-between gap-4"><span>{work.title} <bdi className="whitespace-nowrap text-stone">× {toPersianDigits(qty)}</bdi></span><bdi className="whitespace-nowrap tabular-nums">{formatToman(work.price * qty)} {t}</bdi></li>
            ))}
          </ul>
        ) : query.isError ? (
          <div className={note}><Alert tone="error" title={copy.cart.loadFailed} /><Button variant="outline" onClick={() => query.refetch()}>{copy.cart.retry}</Button></div>
        ) : <div aria-busy="true" style={{ minHeight: 80 }} />}
        <p className="font-semibold tabular-nums">{copy.cart.count(toPersianDigits(count))}{copy.common.listSeparator}{copy.cart.total}: <bdi data-testid="checkout-total">{formatToman(total)} {t}</bdi></p>
        <Button variant="text" href="/cart" className="px-0">{c.editCart}</Button>
        {!chosen && <p className={note}>{c.chooseAddress}</p>}
        <Button disabled={!chosen || !query.data || paying} aria-busy={paying || undefined} onClick={pay}>{c.pay}</Button>
      </section>
    </div>
  );
}
