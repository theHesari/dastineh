import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./LandingHero.module.css";

type Maker = { href: string; photo: string; caption: string };
type Props = { id: string; title: string; verse: ReactNode; action: ReactNode; maker?: Maker | null; side?: "buy" | "sell" };

// F-02.R1a / F-03 (owner's pick 2026-12-27): verse and the page's one action on one side; a maker's hands at work on the
// other, credited and linked to their page. The same component opens /shop and /sell; only the accent differs.
export function LandingHero({ id, title, verse, action, maker, side = "buy" }: Props) {
  return (
    <section className={`container grid-12 ${styles.hero} ${side === "sell" ? "side-artist" : ""}`} aria-labelledby={id}>
      <div className={styles.text}>
        <h1 id={id} className="visually-hidden">{title}</h1>
        {verse}
        {action}
      </div>
      {maker && (
        <figure className={styles.photo}>
          <span className={styles.frame}><Image src={maker.photo} alt="" fill priority sizes="(min-width: 900px) 40vw, 100vw" /></span>
          <figcaption><Link href={maker.href}>{maker.caption}</Link></figcaption>
        </figure>
      )}
    </section>
  );
}
