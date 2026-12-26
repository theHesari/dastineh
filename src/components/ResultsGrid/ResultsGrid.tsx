import type { Listing } from "@/types/listing";
import { ProductCard } from "../ProductCard/ProductCard";
import styles from "./ResultsGrid.module.css";

export function ResultsGrid({ works }: { works: Listing[] }) {
  return (
    <div className={styles.grid}>
      {works.map((w) => <ProductCard key={w.id} listing={w} href={`/works/${w.id}`} morph />)}
    </div>
  );
}
