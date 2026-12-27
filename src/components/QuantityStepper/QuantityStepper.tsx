"use client";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";

type Props = { title: string; qty: number; max?: number; onChange: (qty: number) => void };

const step = [
  "h-[46px] w-12 cursor-pointer border-0 bg-transparent p-0 font-sans text-lead leading-none font-semibold text-ink",
  "disabled:cursor-not-allowed disabled:text-stone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
].join(" ");

// −/+ buttons, 48px wide inside one 48px box, named per work (F-08.R9). Range 1–max (stock, at most 99); the cart store
// also caps at 99.
export function QuantityStepper({ title, qty, max = 99, onChange }: Props) {
  const c = copy.cart;
  return (
    <div className="inline-flex items-center rounded-control border border-dust" role="group" aria-label={`${c.quantity}: ${title}`}>
      <button type="button" className={step} aria-label={c.less(title)} disabled={qty <= 1} onClick={() => onChange(qty - 1)}>−</button>
      <output className="min-w-[2.5ch] text-center tabular-nums" aria-live="polite">{toPersianDigits(qty)}</output>
      <button type="button" className={step} aria-label={c.more(title)} disabled={qty >= max} onClick={() => onChange(qty + 1)}>+</button>
    </div>
  );
}
