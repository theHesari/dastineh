import { listCategories, listOccasions } from "@/api/taxonomy";
import { LinkChips } from "@/components/LinkChips/LinkChips";
import { copy } from "@/copy";
import { searchHref } from "@/lib/searchHref";

// F-02.R2: occasion chips open occasion pages (F-19); type chips open filtered results.
export async function ShopChips() {
  const [occasions, categories] = await Promise.all([listOccasions(), listCategories()]);
  const h = copy.home.hero;
  return (
    <>
      <LinkChips id="shop-occasion" label={h.occasionsLabel} chips={occasions.map((o) => ({ name: o.name, href: `/occasions/${o.slug}` }))} />
      <LinkChips id="shop-category" label={h.spacesLabel} chips={categories.map((c) => ({ name: c.name, href: searchHref({}, { category: c.slug }) }))} />
    </>
  );
}
