import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { Seal } from "../Seal/Seal";
import { AdminNav, NavLinks } from "./AdminNav";
import styles from "./AdminShell.module.css";

type Item = { href: string; label: string };
type Props = { brand: string; navLabel: string; items: Item[]; signOut: ReactNode; children: ReactNode };

// F-21.R2 (kit «مدیریت»): the admin app's own frame — brand and side navigation on the start side, the work area beside it.
// Phones: the navigation becomes a scrolling row above the content.
export function AdminShell({ brand, navLabel, items, signOut, children }: Props) {
  return (
    <div className={styles.shell}>
      <aside className={styles.side}>
        <Link className={styles.brand} href="/admin"><Seal label={brand} size={32} /><span>{brand}</span></Link>
        <Suspense fallback={<NavLinks items={items} label={navLabel} />}><AdminNav items={items} label={navLabel} /></Suspense>
        <div className={styles.out}>{signOut}</div>
      </aside>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
