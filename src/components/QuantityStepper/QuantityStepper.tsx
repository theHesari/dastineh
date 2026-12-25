"use client";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import styles from "./QuantityStepper.module.css";

type Props = { title: string; qty: number; onChange: (qty: number) => void };

// −/+ buttons, 44px, named per work (F-08.R9). Range 1–99 is enforced by the cart store.
export function QuantityStepper({ title, qty, onChange }: Props) {
  const c = copy.cart;
  return (
    <div className={styles.stepper} role="group" aria-label={`${c.quantity}: ${title}`}>
      <button type="button" className={styles.step} aria-label={c.less(title)} disabled={qty <= 1} onClick={() => onChange(qty - 1)}>−</button>
      <output className={styles.qty} aria-live="polite">{toPersianDigits(qty)}</output>
      <button type="button" className={styles.step} aria-label={c.more(title)} disabled={qty >= 99} onClick={() => onChange(qty + 1)}>+</button>
    </div>
  );
}
