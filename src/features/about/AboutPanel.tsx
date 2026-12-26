import { Button } from "@/components/Button/Button";
import { copy } from "@/copy";
import type { ArtistDetail } from "@/types/listing";
import styles from "./AboutPanel.module.css";

// F-12: the artist sees the story buyers read, and can edit it.
export function AboutPanel({ artist }: { artist: ArtistDetail }) {
  const c = copy.about;
  const meta = [artist.craft, artist.city].filter(Boolean).join(copy.common.listSeparator);
  return (
    <section className={styles.panel} aria-labelledby="about-title">
      <h2 id="about-title">{c.dashTitle}</h2>
      {meta && <p className={styles.meta}><bdi>{meta}</bdi></p>}
      {artist.bio ? <p className={styles.bio}>{artist.bio}</p> : <p className={styles.meta}>{c.sub}</p>}
      <Button variant="ghostArtist" icon="arrow" href="/dashboard/about">{c.edit}</Button>
    </section>
  );
}
