import type { ReactNode } from "react";
import type { Listing } from "@/types/listing";
import { ProductCard } from "../ProductCard/ProductCard";
import styles from "./ResultsGrid.module.css";

// fill: equal columns across the given width (inside a landing Section) instead of fixed centred columns.
// cardAction: something under each card (the artist's own «ویرایش» in «حساب من», F-12.R24).
type Props = { works: Listing[]; fill?: boolean; cardAction?: (work: Listing) => ReactNode };

export function ResultsGrid({ works, fill = false, cardAction }: Props) {
  return (
    <div className={`${styles.grid} ${fill ? styles.fill : ""}`}>
      {works.map((w) => cardAction
        ? <div key={w.id} className={styles.cell}><ProductCard listing={w} href={`/works/${w.id}`} morph />{cardAction(w)}</div>
        : <ProductCard key={w.id} listing={w} href={`/works/${w.id}`} morph />)}
    </div>
  );
}
