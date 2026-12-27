import { copy } from "@/copy";
import { Button } from "../Button/Button";
import { DoorArt } from "../DoorArt/DoorArt";
import { Verse } from "../Verse/Verse";
import styles from "./ChooserDoors.module.css";

// Doors never prefetch: /go/* sets the remembered path (TECHNICAL-SPEC §9.2).
// Two equal doors: the one screen allowed two primaries (BRAND-SPEC §5 rule 2).
export function ChooserDoors() {
  const h = copy.home.hero;
  const d = copy.home.chooser;
  return (
    <section className={styles.doors} aria-labelledby="chooser-title">
      <h1 id="chooser-title" className="visually-hidden">{h.title}</h1>
      <div className={`${styles.half} ${styles.buyer}`}>
        <div className={styles.inner}>
          <DoorArt side="buyer" size={112} />
          <Verse text={h.buyerVerse} poet={h.buyerPoet} mode="hero" />
          <Button variant="ghost" icon="arrow" href="/go/shop" prefetch={false}>{d.buyerDoor}</Button>
        </div>
      </div>
      <div className={`${styles.half} ${styles.artist}`}>
        <div className={styles.inner}>
          <DoorArt side="artist" size={112} />
          <Verse text={h.artistVerse} poet={h.artistPoet} mode="hero" />
          <Button variant="ghostArtist" icon="arrow" href="/go/sell" prefetch={false}>{d.artistDoor}</Button>
        </div>
      </div>
    </section>
  );
}
