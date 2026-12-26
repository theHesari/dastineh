"use client";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import styles from "./QuantityStepper.module.css";

type Props = { title: string; qty: number; max?: number; onChange: (qty: number) => void };

// −/+ buttons, 44px, named per work (F-08.R9). Range 1–max (stock, at most 99); the cart store also caps at 99.
export function QuantityStepper({ title, qty, max = 99, onChange }: Props) {
  const c = copy.cart;
  return (
    <div className={styles.stepper} role="group" aria-label={`${c.quantity}: ${title}`}>
      <button type="button" className={styles.step} aria-label={c.less(title)} disabled={qty <= 1} onClick={() => onChange(qty - 1)}>−</button>
      <output className={styles.qty} aria-live="polite">{toPersianDigits(qty)}</output>
      <button type="button" className={styles.step} aria-label={c.more(title)} disabled={qty >= max} onClick={() => onChange(qty + 1)}>+</button>
    </div>
  );
}
