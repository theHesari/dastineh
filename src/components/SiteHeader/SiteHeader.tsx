import Link from "next/link";
import { copy } from "@/copy";
import { Button } from "../Button/Button";
import { Logo } from "../Logo/Logo";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.head}>
      <Link className={styles.brand} href="/">
        <Logo />
        <span className={styles.line}>{copy.common.brandLine}</span>
      </Link>
      <nav className={styles.actions}>
        <Button variant="text" icon="cart" href="/cart">{copy.common.nav.cart}</Button>
        <Button variant="text" icon="user" href="/sign-in">{copy.common.nav.signIn}</Button>
      </nav>
    </header>
  );
}
