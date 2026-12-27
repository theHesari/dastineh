import Image from "next/image";
import { copy } from "@/copy";
import type { ArtistDetail } from "@/types/listing";
import { Button } from "../Button/Button";
import { EmptyState } from "../EmptyState/EmptyState";
import { Icon } from "../Icon/Icon";
import { ResultsGrid } from "../ResultsGrid/ResultsGrid";
import { VerifiedBadge } from "../VerifiedBadge/VerifiedBadge";
import styles from "./ArtistProfile.module.css";

// F-07: who made it — name, drawn signature if any, craft · city, badge with explanation, their story, their works.
export function ArtistProfile({ artist }: { artist: ArtistDetail }) {
  return (
    <>
      <header className={styles.head}>
        { }
        <span className={styles.photo}>{artist.photoUrl ? <Image src={artist.photoUrl} alt="" width={112} height={112} /> : <Icon name="user" size={40} />}</span>
        <div className={styles.info}>
          <h1>{artist.name}</h1>
          {(artist.craft || artist.city) && <p className={styles.meta}><bdi>{[artist.craft, artist.city].filter(Boolean).join(copy.common.metaSeparator)}</bdi></p>}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {artist.signatureUrl && <img className={styles.signImg} src={artist.signatureUrl} alt="" />}
          {artist.verified && <VerifiedBadge />}
        </div>
      </header>
      {artist.bio && (
        <section className={styles.about} aria-labelledby="artist-about">
          <h2 id="artist-about">{copy.about.heading(artist.name)}</h2>
          <p>{artist.bio}</p>
        </section>
      )}
      <section className={styles.works} aria-labelledby="artist-works">
        <h2 id="artist-works">{copy.common.artist.works(artist.name)}</h2>
        {artist.works.length ? (
          <ResultsGrid works={artist.works} />
        ) : (
          <EmptyState text={copy.common.artist.noWorks(artist.name)} actions={<Button variant="ghost" icon="arrow" href="/shop">{copy.common.artist.browseAll}</Button>} />
        )}
      </section>
    </>
  );
}
