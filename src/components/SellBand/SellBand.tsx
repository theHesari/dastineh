import { Button } from "../Button/Button";
import { DoorArt } from "../DoorArt/DoorArt";
import styles from "./SellBand.module.css";

type Props = { title: string; body: string; action: string };

// F-02.R14: the buyer landing's last section invites makers in — indigo side colours, a ghost button (one primary per page).
export function SellBand({ title, body, action }: Props) {
  return (
    <section className={styles.band} aria-labelledby="sell-band-title">
      <div className={`container ${styles.inner}`}>
        <DoorArt side="artist" />
        <div className={styles.text}>
          <h2 id="sell-band-title">{title}</h2>
          <p>{body}</p>
        </div>
        <Button variant="ghostArtist" icon="arrow" href="/go/sell" prefetch={false}>{action}</Button>
      </div>
    </section>
  );
}
