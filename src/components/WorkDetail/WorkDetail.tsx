import Link from "next/link";
import { copy } from "@/copy";
import { formatToman } from "@/lib/money";
import type { WorkDetail as Work } from "@/types/listing";
import { ArtistCard } from "../ArtistCard/ArtistCard";
import { Icon } from "../Icon/Icon";
import { VerifiedBadge } from "../VerifiedBadge/VerifiedBadge";
import styles from "./WorkDetail.module.css";

// F-06: one primary (add to cart); empty optional fields are left out (F-06.R11).
// addToCart and report are slots wired by the page (components stay presentational, Tech §8.1).
export function WorkDetail({ work, addToCart, report }: { work: Work; addToCart?: React.ReactNode; report?: React.ReactNode }) {
  const w = copy.common.work;
  const facts = [
    [w.category, work.category.name],
    [w.materials, work.materials],
    [w.dimensions, work.dimensions],
    [w.occasions, work.occasions.map((o) => o.name).join(copy.common.listSeparator) || null],
  ].filter((f): f is [string, string] => Boolean(f[1]));
  return (
    <article className={styles.work}>
      <div className={styles.media}>
        {/* shortcut: plain img until real photos exist, then next/image (F-06.R9) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {work.image ? <img src={work.image.src} alt={work.image.alt} /> : <Icon name={work.placeholderIcon ?? "image"} size={120} />}
      </div>
      <div className={styles.info}>
        <div className={styles.head}>
          <h1>{work.title}</h1>
          <p className={styles.price}><bdi>{formatToman(work.price)}</bdi> {copy.common.toman}</p>
          {work.artist.verified && <VerifiedBadge />}
        </div>
        {addToCart}
        {work.description && <p>{work.description}</p>}
        <dl className={styles.facts}>
          {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <Link className={styles.maker} href={`/artists/${work.artist.id}`}><ArtistCard artist={work.artist} /></Link>
        {report}
      </div>
    </article>
  );
}
