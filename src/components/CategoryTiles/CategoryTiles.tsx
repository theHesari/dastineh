import Image from "next/image";
import Link from "next/link";
import { toPersianDigits } from "@/lib/digits";
import { Icon } from "../Icon/Icon";
import styles from "./CategoryTiles.module.css";

type Cover = { slug: string; name: string; count: number; href: string; image?: { src: string; alt: string } };

// F-02.R13: each type of work with a cover photo and how many works it holds; opens the filtered results.
export function CategoryTiles({ covers, countLabel }: { covers: Cover[]; countLabel: string }) {
  return (
    <ul className={styles.tiles}>
      {covers.map((c) => (
        <li key={c.slug}>
          <Link className={styles.tile} href={c.href}>
            <span className={styles.media}>
              {c.image ? <Image src={c.image.src} alt="" fill sizes="(min-width: 900px) 360px, 100vw" /> : <Icon name="image" size={48} />}
            </span>
            <span className={styles.name}>{c.name}</span>
            <span className={styles.count}>{toPersianDigits(c.count)} {countLabel}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
