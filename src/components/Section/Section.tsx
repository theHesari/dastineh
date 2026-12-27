import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "../Icon/Icon";
import styles from "./Section.module.css";

type Props = { id: string; title: string; sub?: string; more?: { href: string; label: string }; children: ReactNode };

// Landing section (Brand §8.1, owner's pick 2026-12-27): on wide screens the title lives in the margin and stays in
// view while the section scrolls past; the content ends with "see more" when there is more. Phones stack.
export function Section({ id, title, sub, more, children }: Props) {
  return (
    <section id={id} className={`container ${styles.section}`} aria-labelledby={`${id}-title`}>
      <div className={styles.title}>
        <h2 id={`${id}-title`}>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      <div className={styles.body}>
        {children}
        {more && <Link className={styles.more} href={more.href}>{more.label}<Icon name="arrow" size={18} /></Link>}
      </div>
    </section>
  );
}
