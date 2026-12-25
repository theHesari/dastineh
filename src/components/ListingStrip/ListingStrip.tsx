import type { Listing } from "@/types/listing";
import { ProductCard } from "../ProductCard/ProductCard";
import styles from "./ListingStrip.module.css";

export function ListingStrip({ title, listings }: { title: string; listings: Listing[] }) {
  return (
    <section className={`container ${styles.strip}`} aria-labelledby="strip-title">
      <h2 id="strip-title">{title}</h2>
      <div className={styles.grid}>
        {listings.map((l) => <ProductCard key={l.id} listing={l} href={`/works/${l.id}`} />)}
      </div>
    </section>
  );
}
