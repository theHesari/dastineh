"use client";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import type { Address } from "@/types/address";
import styles from "./Checkout.module.css";

type Props = { addresses: Address[]; selected: string | null; onSelect: (id: string) => void; onDelete: (a: Address) => void };

// Saved addresses as radio cards; the chosen one gets a seal outline.
export function AddressPicker({ addresses, selected, onSelect, onDelete }: Props) {
  const c = copy.checkout;
  return (
    <fieldset className={styles.picker}>
      <legend className="visually-hidden">{c.addressTitle}</legend>
      {addresses.map((a) => (
        <div key={a.id} className={styles.card} data-selected={a.id === selected || undefined}>
          <label className={styles.choice}>
            <input type="radio" name="address" value={a.id} checked={a.id === selected} onChange={() => onSelect(a.id)} />
            <span className={styles.who}>{a.recipient}{copy.common.listSeparator}<bdi>{toPersianDigits(a.phone)}</bdi></span>
            <span className={styles.where}>{[a.province, a.city, a.street].join(copy.common.listSeparator)}</span>
            <span className={styles.where}>{c.fields.postalCode}: <bdi>{toPersianDigits(a.postalCode)}</bdi></span>
          </label>
          <button type="button" className={styles.delete} aria-label={c.deleteLabel(a.recipient)} onClick={() => onDelete(a)}>{c.delete}</button>
        </div>
      ))}
    </fieldset>
  );
}
