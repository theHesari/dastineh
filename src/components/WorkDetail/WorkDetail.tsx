import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { copy } from "@/copy";
import { formatToman } from "@/lib/money";
import type { WorkDetail as Work } from "@/types/listing";
import { ArtistCard } from "../ArtistCard/ArtistCard";
import { Icon, toIconName } from "../Icon/Icon";
import { VerifiedBadge } from "../VerifiedBadge/VerifiedBadge";
import styles from "./WorkDetail.module.css";

// F-06: two columns like Trouva's product page — photos and details; on wide screens both are sticky, so the
// shorter column stays still while the longer one scrolls. One primary (add to cart); empty fields left out (F-06.R11).
// addToCart and report are slots wired by the page (components stay presentational, Tech §8.1).
type Props = {
  work: Work; addToCart?: React.ReactNode; report?: React.ReactNode;
  cardPhoto?: React.ComponentType<{ id: string }>; // the card's photo under the large one while it loads (F-06.R16)
};

export function WorkDetail({ work, addToCart, report, cardPhoto: CardPhoto }: Props) {
  const w = copy.common.work;
  const facts = [
    [w.category, work.category.name],
    [w.materials, work.materials],
    [w.dimensions, work.dimensions],
    [w.occasions, work.occasions.map((o) => o.name).join(copy.common.listSeparator) || null],
  ].filter((f): f is [string, string] => Boolean(f[1]));
  return (
    <article className={styles.work}>
      <div className={styles.gallery} data-part="gallery">
        <div className={styles.media}>
        {work.image ? (
          <ViewTransition name={`work-${work.id}`} share="morph" default="none">
            <span className={styles.photo}>{CardPhoto && <CardPhoto id={work.id} />}<Image src={work.image.src} alt={work.image.alt} fill priority sizes="(min-width: 900px) 58vw, 100vw" /></span>
          </ViewTransition>
        ) : <Icon name={toIconName(work.placeholderIcon)} size={120} />}
        </div>
      </div>
      <div className={styles.info} data-part="details">
        <div className={styles.head}>
          <Link className={styles.byline} href={`/artists/${work.artist.id}`}>{work.artist.name}</Link>
          <h1>{work.title}</h1>
          <p className={styles.price}><bdi>{formatToman(work.price)}</bdi> {copy.common.toman}</p>
          {work.artist.verified && <VerifiedBadge />}
        </div>
        {addToCart}
        {work.description && <p>{work.description}</p>}
        <dl className={styles.facts}>
          {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <div className={styles.makerBlock}>
          <Link className={styles.maker} href={`/artists/${work.artist.id}`}><ArtistCard artist={work.artist} /></Link>
          {work.artistBio && <p className={styles.story}>{work.artistBio.split("\n")[0]}</p>}
          {work.artistBio && <Link className={styles.more} href={`/artists/${work.artist.id}`}>{copy.about.readMore(work.artist.name)}</Link>}
        </div>
        {report}
      </div>
    </article>
  );
}
