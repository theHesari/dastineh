import { Fragment } from "react";
import type { Artist } from "@/types/listing";
import { Icon } from "../Icon/Icon";
import styles from "./ArtistCard.module.css";

export function ArtistCard({ artist }: { artist: Artist }) {
  return (
    <div className={styles.artist}>
      <span className={styles.photo}><Icon name="user" size={28} /></span>
      <span className={styles.info}>
        <span className={styles.name}>{artist.name}</span>
        {(artist.craft || artist.city) && (
          <span className={styles.meta}>{[artist.craft, artist.city].filter(Boolean).map((p, i) => <Fragment key={i}>{i > 0 && " · "}<bdi>{p}</bdi></Fragment>)}</span>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {artist.signatureUrl ? <img className={styles.signImg} src={artist.signatureUrl} alt="" /> : <span className={styles.sign}>{artist.name}</span>}
      </span>
    </div>
  );
}
