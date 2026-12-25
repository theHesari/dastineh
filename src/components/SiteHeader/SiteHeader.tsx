import Link from "next/link";
import { copy } from "@/copy";
import { Button } from "../Button/Button";
import { Seal } from "../Seal/Seal";
import styles from "./SiteHeader.module.css";

type Props = { switchLink?: { href: string; label: string }; cart?: React.ReactNode; account?: React.ReactNode };

// switchLink: the quiet link to the other side; goes through /go/* so the choice is remembered.
export function SiteHeader({ switchLink, cart, account }: Props) {
  return (
    <header className={styles.head}>
      <div className={`container ${styles.row}`}>
      <Link className={styles.brand} href="/">
        <Seal label={copy.common.name} size={36} />
        <span className={styles.line}>{copy.common.brandLine}</span>
      </Link>
      <nav className={styles.actions}>
        {switchLink && <Link className={styles.switch} href={switchLink.href} prefetch={false}>{switchLink.label}</Link>}
        {cart ?? <Button variant="text" icon="cart" href="/cart">{copy.common.nav.cart}</Button>}
        {account ?? <Button variant="text" icon="user" href="/sign-in">{copy.common.nav.signIn}</Button>}
      </nav>
      </div>
    </header>
  );
}
