import type { Listing } from "@/types/listing";
import { ProductCard } from "../ProductCard/ProductCard";
import styles from "./ResultsGrid.module.css";

// fill: equal columns across the given width (inside a landing Section) instead of fixed centred columns.
export function ResultsGrid({ works, fill = false }: { works: Listing[]; fill?: boolean }) {
  return (
    <div className={`${styles.grid} ${fill ? styles.fill : ""}`}>
      {works.map((w) => <ProductCard key={w.id} listing={w} href={`/works/${w.id}`} morph />)}
    </div>
  );
}
