import Image from "next/image";
import Link from "next/link";
import { copy } from "@/copy";
import type { ArtistDetail } from "@/types/listing";
import { ProductCard } from "../ProductCard/ProductCard";
import { VerifiedBadge } from "../VerifiedBadge/VerifiedBadge";
import styles from "./MakerSpotlight.module.css";

// F-02.R12: one maker — workshop photo, who they are, the first lines of their story and three of their works.
export function MakerSpotlight({ artist }: { artist: ArtistDetail }) {
  const meta = [artist.craft, artist.city].filter(Boolean).join(copy.common.metaSeparator);
  return (
    <div className={styles.spot}>
      {artist.photoUrl && (
        <Link className={styles.photo} href={`/artists/${artist.id}`} tabIndex={-1} aria-hidden="true">
          <Image src={artist.photoUrl} alt="" fill sizes="(min-width: 900px) 420px, 100vw" />
        </Link>
      )}
      <div className={styles.text}>
        <h3>{artist.name}</h3>
        {meta && <p className={styles.meta}>{meta}</p>}
        {artist.verified && <VerifiedBadge mode="seal" />}
        {artist.bio && <p className={styles.story}>{artist.bio.split("\n")[0]}</p>}
        <Link className={styles.more} href={`/artists/${artist.id}`}>{copy.about.readMore(artist.name)}</Link>
        <div className={styles.works}>
          {artist.works.map((w) => <ProductCard key={w.id} listing={w} href={`/works/${w.id}`} />)}
        </div>
      </div>
    </div>
  );
}
