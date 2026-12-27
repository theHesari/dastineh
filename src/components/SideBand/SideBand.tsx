import { Button } from "../Button/Button";
import { DoorArt } from "../DoorArt/DoorArt";
import styles from "./SideBand.module.css";

type Props = { side: "artist" | "buyer"; title: string; body: string; action: string };

// F-02.R14 / F-03: each landing ends by inviting the other side, in that side's colour and drawing; a ghost button
// (one primary per page). Links to /go/* are never prefetched (F-01.R7).
export function SideBand({ side, title, body, action }: Props) {
  const artist = side === "artist";
  return (
    <section className={`${styles.band} ${styles[side]}`} aria-labelledby={`band-${side}`}>
      <div className={`container ${styles.inner}`}>
        <DoorArt side={side} />
        <div className={styles.text}>
          <h2 id={`band-${side}`}>{title}</h2>
          <p>{body}</p>
        </div>
        <Button variant={artist ? "ghostArtist" : "ghost"} icon="arrow" href={artist ? "/go/sell" : "/go/shop"} prefetch={false}>{action}</Button>
      </div>
    </section>
  );
}
