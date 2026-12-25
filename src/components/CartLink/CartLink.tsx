"use client";
import { copy } from "@/copy";
import { useCart } from "@/features/cart/useCart";
import { toPersianDigits } from "@/lib/digits";
import { Button } from "../Button/Button";
import styles from "./CartLink.module.css";

// Header cart link with the number of items (lives in the browser, so a small client island).
export function CartLink() {
  const count = useCart().reduce((n, l) => n + l.qty, 0);
  return (
    <Button variant="text" icon="cart" href="/cart">
      {copy.common.nav.cart}
      {count > 0 && <span className={styles.count}>{toPersianDigits(count)}</span>}
    </Button>
  );
}
