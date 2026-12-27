import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { toPersianDigits } from "@/lib/digits";
import { Icon } from "../Icon/Icon";
import styles from "./CategoryTiles.module.css";

export type Cover = { slug: string; name: string; count: number; href: string; image?: { src: string; alt: string }; art?: ReactNode };

// F-02.R10, R13 (kit tile): each type of work or occasion with a cover photo and how many works it holds; opens its
// results. Without a photo the cream frame keeps a line drawing (the occasion's, or the image icon).
export function CategoryTiles({ covers, countLabel }: { covers: Cover[]; countLabel: string }) {
  return (
    <ul className={styles.tiles}>
      {covers.map((c) => (
        <li key={c.slug}>
          <Link className={styles.tile} href={c.href}>
            <span className={styles.media}>
              {c.image ? <Image src={c.image.src} alt="" fill sizes="(min-width: 900px) 280px, 33vw" /> : c.art ?? <Icon name="image" size={48} />}
            </span>
            <span className={styles.text}>
              <span className={styles.name}>{c.name}</span>
              <span className={styles.count}>{toPersianDigits(c.count)} {countLabel}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
