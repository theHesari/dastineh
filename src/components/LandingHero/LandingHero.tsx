import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./LandingHero.module.css";

type Photo = { src: string; caption?: string; href?: string };
type Props = { id: string; title?: string; photo?: Photo | null; side?: "buy" | "sell"; children: ReactNode };

// F-02.R1a / F-03.R7 / F-07 (owner's picks 2026-12-27): words on one side — a verse and the page's action on the
// landings, the artist's name and first line on their page — and a workshop photo on the other, optionally credited
// and linked. `title` adds a visually hidden H1 when the words have none.
export function LandingHero({ id, title, photo, side = "buy", children }: Props) {
  return (
    <section className={`container ${styles.hero} ${styles[side]}`} aria-labelledby={id}>
      <div className={styles.text}>
        {title && <h1 id={id} className="visually-hidden">{title}</h1>}
        {children}
      </div>
      {photo && (
        <figure className={styles.photo}>
          <span className={styles.frame}><Image src={photo.src} alt="" fill priority sizes="(min-width: 900px) 42vw, 100vw" /></span>
          {photo.caption && <figcaption>{photo.href ? <Link href={photo.href}>{photo.caption}</Link> : photo.caption}</figcaption>}
        </figure>
      )}
    </section>
  );
}
