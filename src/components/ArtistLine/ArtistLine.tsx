import Image from "next/image";
import { copy } from "@/copy";
import type { Artist } from "@/types/listing";
import styles from "./ArtistLine.module.css";

// F-02.R12 (owner's pick 2026-12-27): one sentence from the artist's own story gets the space; who said it sits quietly
// under it. The section's "see more" leads to their page.
export function ArtistLine({ artist, line }: { artist: Artist; line: string }) {
  return (
    <figure className={styles.line}>
      <blockquote>«{line}»</blockquote>
      <figcaption>
        {artist.photoUrl && <Image src={artist.photoUrl} alt="" width={48} height={48} />}
        <span><strong>{artist.name}</strong><span>{[artist.craft, artist.city].filter(Boolean).join(copy.common.listSeparator)}</span></span>
      </figcaption>
    </figure>
  );
}
