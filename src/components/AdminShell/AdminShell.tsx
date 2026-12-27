"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Seal } from "../Seal/Seal";
import styles from "./AdminShell.module.css";

type Item = { href: string; label: string };
type Props = { brand: string; navLabel: string; items: Item[]; signOut: ReactNode; children: ReactNode };

// F-21.R2 (kit «مدیریت»): the admin app's own frame — brand and side navigation on the start side, the work area beside it.
// Phones: the navigation becomes a scrolling row above the content.
export function AdminShell({ brand, navLabel, items, signOut, children }: Props) {
  const path = usePathname();
  const current = items.filter((i) => path === i.href || path.startsWith(`${i.href}/`)).sort((a, b) => b.href.length - a.href.length)[0]?.href;
  return (
    <div className={styles.shell}>
      <aside className={styles.side}>
        <Link className={styles.brand} href="/admin"><Seal label={brand} size={32} /><span>{brand}</span></Link>
        <nav aria-label={navLabel} className={styles.nav}>
          {items.map((i) => <Link key={i.href} href={i.href} aria-current={i.href === current ? "page" : undefined}>{i.label}</Link>)}
        </nav>
        <div className={styles.out}>{signOut}</div>
      </aside>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
