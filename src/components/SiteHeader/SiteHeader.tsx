import Link from "next/link";
import type { ReactNode } from "react";
import { copy } from "@/copy";
import { Button } from "../Button/Button";
import { Icon } from "../Icon/Icon";
import { Seal } from "../Seal/Seal";
import styles from "./SiteHeader.module.css";

type Props = {
  switchLink?: { href: string; label: string };
  cart?: ReactNode;
  account?: ReactNode;
  // The section links row (a <SectionLinks>); artist: the accent becomes indigo.
  nav?: ReactNode;
  side?: "buyer" | "artist";
};

// DESIGN-SYSTEM §6. switchLink: the quiet link to the other side; goes through /go/* so the choice is remembered.
export function SiteHeader({ switchLink, cart, account, nav, side }: Props) {
  const c = copy.common;
  return (
    <header className={[styles.head, side === "artist" && "side-artist"].filter(Boolean).join(" ")}>
      <div className={`container ${styles.row}`}>
        <Link className={styles.brand} href="/">
          <Seal label={c.name} size={32} />
          <span className={styles.word} aria-hidden="true">{c.name}</span>
        </Link>
        <div className={styles.actions}>
          <Link className={styles.search} href="/search" aria-label={c.nav.search}>
            <Icon name="search" size={24} />
          </Link>
          {cart ?? <Button variant="text" icon="cart" href="/cart">{c.nav.cart}</Button>}
          {account ?? <Button variant="text" icon="user" href="/sign-in">{c.nav.signIn}</Button>}
        </div>
      </div>
      {(nav || switchLink) && (
        <nav className={`container ${styles.nav}`} aria-label={c.nav.sections}>
          {nav ?? <span />}
          {switchLink && <Link className={styles.switch} href={switchLink.href} prefetch={false}>{switchLink.label}</Link>}
        </nav>
      )}
    </header>
  );
}
