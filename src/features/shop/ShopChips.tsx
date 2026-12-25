import { listCategories, listOccasions } from "@/api/taxonomy";
import { LinkChips } from "@/components/LinkChips/LinkChips";
import { copy } from "@/copy";
import { searchHref } from "@/lib/searchHref";
import styles from "./ShopChips.module.css";

// F-02.R2: occasion chips open occasion pages (F-19); type chips open filtered results.
export async function ShopChips() {
  const [occasions, categories] = await Promise.all([listOccasions(), listCategories()]);
  const h = copy.home.hero;
  // One compact row: occasions, a quiet divider, then types of work (owner request: take less space).
  return (
    <div className={styles.row}>
      <LinkChips compact id="shop-occasion" label={h.occasionsLabel} chips={occasions.map((o) => ({ name: o.name, href: `/occasions/${o.slug}` }))} />
      <span className={styles.divider} aria-hidden="true" />
      <LinkChips compact id="shop-category" label={h.spacesLabel} chips={categories.map((c) => ({ name: c.name, href: searchHref({}, { category: c.slug }) }))} />
    </div>
  );
}
