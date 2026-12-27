import { Button } from "@/components/Button/Button";
import { copy } from "@/copy";
import type { ArtistDetail } from "@/types/listing";
import styles from "./AboutPanel.module.css";

// F-12: the story buyers read, with a way to edit it. Content only: the dashboard puts it in a margin Section.
export function AboutPanel({ artist }: { artist: ArtistDetail }) {
  const c = copy.about;
  return (
    <div className={styles.panel}>
      {artist.bio ? <p className={styles.bio}>{artist.bio}</p> : <p className={styles.meta}>{c.sub}</p>}
      <Button variant="ghostArtist" icon="arrow" href="/dashboard/about">{c.edit}</Button>
    </div>
  );
}
