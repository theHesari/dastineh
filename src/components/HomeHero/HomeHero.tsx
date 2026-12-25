import { copy } from "@/copy";
import { Button } from "../Button/Button";
import { ChipGroup } from "../ChipGroup/ChipGroup";
import { SearchBar } from "../SearchBar/SearchBar";
import { Steps } from "../Steps/Steps";
import { Verse } from "../Verse/Verse";
import styles from "./HomeHero.module.css";

// Two equal halves: the one screen allowed two primaries (BRAND-SPEC §5 rule 2).
export function HomeHero() {
  const h = copy.home.hero;
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <h1 id="home-title" className="visually-hidden">{copy.common.name}، {copy.common.brandLine}</h1>
      <div className={`${styles.half} ${styles.buyer}`}>
        <Verse text={h.buyerVerse} poet={h.buyerPoet} mode="hero" />
        <SearchBar id="home-q" action="/search" />
        <ChipGroup label={h.occasionsLabel} items={h.occasions} searchPath="/search" />
        <ChipGroup label={h.spacesLabel} items={h.spaces} searchPath="/search" />
      </div>
      <div className={`${styles.half} ${styles.artist}`}>
        <Verse text={h.artistVerse} poet={h.artistPoet} mode="hero" />
        <Steps items={h.steps} />
        <div><Button variant="artist" href="/sell">{h.startSelling}</Button></div>
      </div>
    </section>
  );
}
