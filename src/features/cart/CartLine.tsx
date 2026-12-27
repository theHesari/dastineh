"use client";
import Image from "next/image";
import Link from "next/link";
import { Icon, toIconName } from "@/components/Icon/Icon";
import { QuantityStepper } from "@/components/QuantityStepper/QuantityStepper";
import { copy } from "@/copy";
import { confirmAction } from "@/features/feedback/confirm";
import { toast } from "@/features/feedback/toast";
import { formatToman } from "@/lib/money";
import type { Listing } from "@/types/listing";
import { cart } from "./store";
import styles from "./CartView.module.css";

// One basket row: photo, name and maker, unit price, quantity, line total, remove (asks first).
export function CartLine({ work, qty }: { work: Listing; qty: number }) {
  const c = copy.cart;
  const t = copy.common.toman;
  const remove = async () => {
    if (!(await confirmAction({ title: c.removeConfirm(work.title), body: c.removeConfirmBody, confirm: c.remove }))) return;
    cart.remove(work.id);
    toast(c.removed);
  };
  return (
    <li className={styles.line}>
      <Link href={`/works/${work.id}`} className={styles.thumb} tabIndex={-1} aria-hidden="true">
        {work.image ? <Image src={work.image.src} alt="" fill sizes="72px" /> : <Icon name={toIconName(work.placeholderIcon)} size={32} />}
      </Link>
      <div className={styles.info}>
        <Link href={`/works/${work.id}`} className={styles.title}>{work.title}</Link>
        <span className={styles.artist}><bdi>{work.artist.name}</bdi></span>
        <span className={styles.unit}><span className="visually-hidden">{c.unitPrice}: </span><bdi>{formatToman(work.price)}</bdi> {t}</span>
      </div>
      <div className={styles.controls}>
        <QuantityStepper title={work.title} qty={qty} max={Math.min(99, work.stock ?? 99)} onChange={(n) => cart.setQty(work.id, n)} />
        <button type="button" className={styles.remove} aria-label={c.removeLabel(work.title)} onClick={remove}>{c.remove}</button>
      </div>
      <p className={styles.lineTotal}><span className="visually-hidden">{c.lineTotal}: </span><bdi>{formatToman(work.price * qty)}</bdi><small>{t}</small></p>
    </li>
  );
}
