"use client";
import { copy } from "@/copy";
import { cart } from "@/features/cart/store";
import { formatToman } from "@/lib/money";
import type { Artist, Listing } from "@/types/listing";
import { QuantityStepper } from "../QuantityStepper/QuantityStepper";
import styles from "./CartView.module.css";

export function CartGroup({ artist, rows }: { artist: Artist; rows: { work: Listing; qty: number }[] }) {
  const c = copy.cart;
  return (
    <section className={styles.group} aria-labelledby={`cart-${artist.id}`}>
      <h2 id={`cart-${artist.id}`}>{artist.name}</h2>
      <ul className={styles.lines}>
        {rows.map(({ work, qty }) => (
          <li key={work.id} className={styles.line}>
            <span className={styles.title}>{work.title}</span>
            <bdi className={styles.price}>{formatToman(work.price)} {copy.common.toman}</bdi>
            <QuantityStepper title={work.title} qty={qty} onChange={(n) => cart.setQty(work.id, n)} />
            <button type="button" className={styles.remove} aria-label={c.removeLabel(work.title)} onClick={() => cart.remove(work.id)}>{c.remove}</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
