import Link from "next/link";
import type { Term } from "@/types/listing";
import { OccasionArt } from "../OccasionArt/OccasionArt";
import styles from "./OccasionTiles.module.css";

// F-02.R10: one tile per active occasion — its line drawing and name — opening the occasion page (F-19).
export function OccasionTiles({ occasions }: { occasions: Term[] }) {
  return (
    <ul className={styles.tiles}>
      {occasions.map((o) => (
        <li key={o.slug}>
          <Link className={styles.tile} href={`/occasions/${o.slug}`}>
            <span className={styles.frame}><OccasionArt slug={o.slug} size="small" /></span>
            <span>{o.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
