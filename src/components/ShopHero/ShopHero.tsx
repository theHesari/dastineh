import type { ReactNode } from "react";
import { copy } from "@/copy";
import { SearchBar } from "../SearchBar/SearchBar";
import { Verse } from "../Verse/Verse";
import styles from "./ShopHero.module.css";

// children: the shortcut chips (loaded from the catalog by the page).
export function ShopHero({ children }: { children?: ReactNode }) {
  const h = copy.home.hero;
  return (
    <section className={`container ${styles.hero}`} aria-labelledby="shop-title">
      <h1 id="shop-title" className="visually-hidden">{h.title}</h1>
      <Verse text={h.buyerVerse} poet={h.buyerPoet} mode="hero" />
      <SearchBar id="shop-q" action="/search" />
      {children}
    </section>
  );
}
