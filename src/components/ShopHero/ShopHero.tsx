import type { ReactNode } from "react";
import { copy } from "@/copy";
import { ScrollCue } from "../ScrollCue/ScrollCue";
import { SearchBar } from "../SearchBar/SearchBar";
import { Verse } from "../Verse/Verse";
import styles from "./ShopHero.module.css";

// The whole first screen: verse, search and the shortcut chips (children, loaded by the page); a cue scrolls to the works.
export function ShopHero({ children }: { children?: ReactNode }) {
  const h = copy.home.hero;
  return (
    <section className={`container ${styles.hero}`} aria-labelledby="shop-title">
      <h1 id="shop-title" className="visually-hidden">{h.title}</h1>
      <Verse text={h.buyerVerse} poet={h.buyerPoet} mode="hero" />
      <SearchBar id="shop-q" action="/search" />
      {children}
      <ScrollCue target="works" label={copy.home.seeWorks} />
    </section>
  );
}
