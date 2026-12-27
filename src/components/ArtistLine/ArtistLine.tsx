import Image from "next/image";
import { copy } from "@/copy";
import type { Artist } from "@/types/listing";
import styles from "./ArtistLine.module.css";

// F-02.R12, F-03 (kit .al): a square portrait, one sentence from the artist's own story, who said it. The section's
// «داستان کامل» leads to their page. /shop and /sell show the same block, each with a different maker.
export function ArtistLine({ artist, line }: { artist: Artist; line: string }) {
  return (
    <figure className={styles.line}>
      {artist.photoUrl && <span className={styles.photo}><Image src={artist.photoUrl} alt="" fill sizes="(min-width: 900px) 20vw, 50vw" /></span>}
      <div className={styles.text}>
        <blockquote>«{line}»</blockquote>
        <figcaption>{artist.name}<span>{[artist.craft, artist.city].filter(Boolean).join(copy.common.listSeparator)}</span></figcaption>
      </div>
    </figure>
  );
}
