import { Button } from "../Button/Button";
import styles from "./SideBand.module.css";

type Props = { side: "artist" | "buyer"; title: string; body: string; action: string };

// F-02.R14 / F-03 (owner's pick): each landing ends with one cream band inviting the other side — the «هنرمند هستید؟»
// band and its sell-side twin — with a secondary button (one primary per page). Links to /go/* are never prefetched.
export function SideBand({ side, title, body, action }: Props) {
  const artist = side === "artist";
  return (
    <section className={styles.band} aria-labelledby={`band-${side}`}>
      <div className={`container ${styles.inner}`}>
        <h2 id={`band-${side}`}>{title}</h2>
        <p>{body}</p>
        <Button variant="secondary" icon="arrow" href={artist ? "/go/sell" : "/go/shop"} prefetch={false}>{action}</Button>
      </div>
    </section>
  );
}
