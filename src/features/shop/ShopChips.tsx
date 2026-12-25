import { listCategories, listOccasions } from "@/api/taxonomy";
import { LinkChips } from "@/components/LinkChips/LinkChips";
import { copy } from "@/copy";
import { searchHref } from "@/lib/searchHref";

// F-02.R2: chips open results filtered by occasion or type of work.
export async function ShopChips() {
  const [occasions, categories] = await Promise.all([listOccasions(), listCategories()]);
  const h = copy.home.hero;
  return (
    <>
      <LinkChips id="shop-occasion" label={h.occasionsLabel} chips={occasions.map((o) => ({ name: o.name, href: searchHref({}, { occasion: o.slug }) }))} />
      <LinkChips id="shop-category" label={h.spacesLabel} chips={categories.map((c) => ({ name: c.name, href: searchHref({}, { category: c.slug }) }))} />
    </>
  );
}
