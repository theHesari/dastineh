import { copy } from "@/copy";
import { ChipGroup } from "../ChipGroup/ChipGroup";
import { SearchBar } from "../SearchBar/SearchBar";
import { Verse } from "../Verse/Verse";
import styles from "./ShopHero.module.css";

export function ShopHero() {
  const h = copy.home.hero;
  return (
    <section className={`container ${styles.hero}`} aria-labelledby="shop-title">
      <h1 id="shop-title" className="visually-hidden">{h.title}</h1>
      <Verse text={h.buyerVerse} poet={h.buyerPoet} mode="hero" />
      <SearchBar id="shop-q" action="/search" />
      <ChipGroup label={h.occasionsLabel} items={h.occasions} searchPath="/search" />
      <ChipGroup label={h.spacesLabel} items={h.spaces} searchPath="/search" />
    </section>
  );
}
