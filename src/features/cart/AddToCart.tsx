"use client";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/Button/Button";
import { QuantityStepper } from "@/components/QuantityStepper/QuantityStepper";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { toast } from "@/features/feedback/toast";
import { cart } from "./store";
import { useCart } from "./useCart";
import styles from "./AddToCart.module.css";

// F-06: choose how many, add, and always see how many of this work are already in the basket.
export function AddToCart({ workId, title }: { workId: string; title: string }) {
  const [qty, setQty] = useState(1);
  const inBasket = useCart().find((l) => l.id === workId)?.qty ?? 0;
  const c = copy.common.cart;
  return (
    <div className={styles.wrap}>
      <div className={styles.row}>
        <QuantityStepper title={title} qty={qty} onChange={(n) => setQty(Math.min(99, Math.max(1, n)))} />
        <Button icon="cart" onClick={() => { cart.add(workId, qty); setQty(1); toast(c.added); }}>{copy.common.buttons.addToCart}</Button>
      </div>
      {inBasket > 0 && (
        <p className={styles.inBasket} data-testid="in-basket">
          {c.inBasket(toPersianDigits(inBasket))} <Link href="/cart">{c.view}</Link>
        </p>
      )}
    </div>
  );
}
