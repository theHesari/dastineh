import type { ReactNode } from "react";
import styles from "./Section.module.css";

type Props = { id: string; title: string; sub?: string; tone?: "paper" | "cream"; children: ReactNode };

// One landing section (F-02.R9): centred title, optional line under it, then its content; --section of air around.
export function Section({ id, title, sub, tone = "paper", children }: Props) {
  return (
    <section className={`${styles.section} ${styles[tone]}`} aria-labelledby={`${id}-title`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <h2 id={`${id}-title`}>{title}</h2>
          {sub && <p>{sub}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
