import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/types/listing";
import styles from "./ArchShelf.module.css";

// F-02.R8: under the hero search, real works in arch-topped frames (the shape of a Persian window, Brand §6.2).
export function ArchShelf({ works }: { works: Listing[] }) {
  if (!works.length) return null;
  return (
    <ul className={styles.shelf}>
      {works.map((w) => w.image && (
        <li key={w.id}>
          <Link className={styles.arch} href={`/works/${w.id}`} aria-label={w.title}>
            <Image src={w.image.src} alt="" fill sizes="(min-width: 900px) 168px, 30vw" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
