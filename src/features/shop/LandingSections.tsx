import { listOccasions } from "@/api/taxonomy";
import { getFeaturedMaker, listCategoryCovers, listShowcase } from "@/api/showcase";
import { ArchShelf } from "@/components/ArchShelf/ArchShelf";
import { CategoryTiles } from "@/components/CategoryTiles/CategoryTiles";
import { MakerSpotlight } from "@/components/MakerSpotlight/MakerSpotlight";
import { OccasionTiles } from "@/components/OccasionTiles/OccasionTiles";
import { Section } from "@/components/Section/Section";
import { copy } from "@/copy";
import { searchHref } from "@/lib/searchHref";

const s = copy.home.sections;

// F-02.R8–R12: the data-backed parts of the buyer landing, each streamed in its own Suspense boundary by the page.
export async function Showcase() {
  return <ArchShelf works={await listShowcase(5)} />;
}

export async function OccasionsSection() {
  const occasions = await listOccasions();
  if (!occasions.length) return null;
  return <Section id="occasions" title={s.occasions}><OccasionTiles occasions={occasions} /></Section>;
}

export async function CategoriesSection() {
  const covers = (await listCategoryCovers()).filter((c) => c.count > 0);
  if (!covers.length) return null;
  return (
    <Section id="categories" title={s.categories}>
      <CategoryTiles countLabel={s.works} covers={covers.map((c) => ({ ...c, href: searchHref({}, { category: c.slug }) }))} />
    </Section>
  );
}

export async function MakerSection() {
  const artist = await getFeaturedMaker(3);
  if (!artist) return null;
  return <Section id="maker" title={s.maker} tone="cream"><MakerSpotlight artist={artist} /></Section>;
}
