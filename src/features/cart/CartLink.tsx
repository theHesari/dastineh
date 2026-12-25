"use client";
import { copy } from "@/copy";
import { useCart } from "./useCart";
import { toPersianDigits } from "@/lib/digits";
import { Button } from "@/components/Button/Button";
import styles from "./CartLink.module.css";

// Header cart link with the number of items (lives in the browser, so a small client island).
export function CartLink() {
  const count = useCart().reduce((n, l) => n + l.qty, 0);
  return (
    <Button
      variant="text"
      icon="cart"
      href="/cart"
      badge={count > 0 && <span className={styles.count} data-testid="cart-count">{toPersianDigits(count)}</span>}
    >
      {copy.common.nav.cart}
    </Button>
  );
}
