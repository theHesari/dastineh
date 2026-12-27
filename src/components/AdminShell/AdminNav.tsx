"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./AdminShell.module.css";

type Item = { href: string; label: string };

// The side navigation with the current section marked (reads the URL, so it streams inside a Suspense boundary).
export function AdminNav({ items, label }: { items: Item[]; label: string }) {
  const path = usePathname();
  const current = items.filter((i) => path === i.href || path.startsWith(`${i.href}/`)).sort((a, b) => b.href.length - a.href.length)[0]?.href;
  return <NavLinks items={items} label={label} current={current} />;
}

export function NavLinks({ items, label, current }: { items: Item[]; label: string; current?: string }) {
  return (
    <nav aria-label={label} className={styles.nav}>
      {items.map((i) => <Link key={i.href} href={i.href} aria-current={i.href === current ? "page" : undefined}>{i.label}</Link>)}
    </nav>
  );
}
