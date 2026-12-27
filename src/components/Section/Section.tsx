import type { ReactNode } from "react";
import { Button } from "../Button/Button";
import styles from "./Section.module.css";

type Props = { id: string; title: string; sub?: string; more?: { href: string; label: string }; children: ReactNode };

// Margin section (DESIGN-SYSTEM §3, owner's pick): on wide screens the title, its lead and «بیشتر ببینید» live in the
// start margin and stay in view while the section scrolls past; the content takes the other 9 columns. Phones stack.
export function Section({ id, title, sub, more, children }: Props) {
  return (
    <section id={id} className={`container ${styles.section}`} aria-labelledby={`${id}-title`}>
      <div className={styles.title}>
        <h2 id={`${id}-title`}>{title}</h2>
        {sub && <p>{sub}</p>}
        {more && <Button variant="text" icon="arrow" href={more.href} className={styles.more}>{more.label}</Button>}
      </div>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
