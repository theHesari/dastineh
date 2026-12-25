"use client";
import Link from "next/link";
import { useState } from "react";
import { copy } from "@/copy";
import { cart } from "@/features/cart/store";
import { Button } from "../Button/Button";
import styles from "./AddToCart.module.css";

export function AddToCart({ workId }: { workId: string }) {
  const [added, setAdded] = useState(false);
  return (
    <div className={styles.wrap}>
      <Button icon="cart" onClick={() => { cart.add(workId); setAdded(true); }}>{copy.common.buttons.addToCart}</Button>
      <p role="status" className={styles.status}>
        {added && <>{copy.common.cart.added} <Link href="/cart">{copy.common.cart.view}</Link></>}
      </p>
    </div>
  );
}
