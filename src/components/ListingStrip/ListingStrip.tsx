import type { Listing } from "@/types/listing";
import { ProductCard } from "../ProductCard/ProductCard";
import styles from "./ListingStrip.module.css";

export function ListingStrip({ title, listings, id }: { title: string; listings: Listing[]; id?: string }) {
  return (
    <section id={id} className={`container ${styles.strip}`} aria-labelledby="strip-title">
      <h2 id="strip-title" tabIndex={-1}>{title}</h2>
      <div className={styles.grid}>
        {listings.map((l) => <ProductCard key={l.id} listing={l} href={`/works/${l.id}`} morph />)}
      </div>
    </section>
  );
}
