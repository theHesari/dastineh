import { listRecentWorks } from "@/api/works";
import { listCategoryCovers, listMakers, listOccasionCovers } from "@/api/showcase";
import { ArtistLine } from "@/components/ArtistLine/ArtistLine";
import { CategoryTiles } from "@/components/CategoryTiles/CategoryTiles";
import { OccasionTiles } from "@/components/OccasionTiles/OccasionTiles";
import { ProductRow } from "@/components/ProductRow/ProductRow";
import { Section } from "@/components/Section/Section";
import { copy } from "@/copy";
import { searchHref } from "@/lib/searchHref";

const h = copy.home;
const s = h.sections;

// F-02.R9–R12, F-03: the data-backed landing sections, each streamed in its own Suspense boundary by the page.
export async function FreshSection() {
  const works = await listRecentWorks(12);
  if (!works.length) return null;
  // DESIGN-SYSTEM §10: the works slide sideways in one row; the wrapper keeps the #works anchor.
  return <div id="works"><ProductRow id="works-row" title={h.strip} lead={s.fresh} more={{ href: "/search", label: h.more }} works={works} /></div>;
}

export async function OccasionsSection() {
  const occasions = await listOccasionCovers();
  if (!occasions.length) return null;
  return <Section id="occasions" title={s.occasions} sub={s.occasionsSub}><OccasionTiles occasions={occasions} countLabel={s.works} /></Section>;
}

export async function CategoriesSection() {
  const covers = (await listCategoryCovers()).filter((c) => c.count > 0);
  if (!covers.length) return null;
  return (
    <Section id="categories" title={s.categories} sub={s.categoriesSub} more={{ href: "/search", label: h.more }}>
      <CategoryTiles countLabel={s.works} covers={covers.map((c) => ({ ...c, href: searchHref({}, { category: c.slug }) }))} />
    </Section>
  );
}

// One artist line: which maker depends on the page, so /shop and /sell show different people (index into listMakers).
export async function ArtistSection({ side, index }: { side: "buy" | "sell"; index: number }) {
  const makers = await listMakers(4);
  const m = makers[index % Math.max(1, makers.length)];
  if (!m) return null;
  const [title, sub] = side === "buy" ? [s.maker, s.makerSub] : [copy.sell.makers, copy.sell.makersSub];
  return (
    <Section id={`artist-${side}`} title={title} sub={sub} more={{ href: `/artists/${m.artist.id}`, label: h.fullStory }}>
      <ArtistLine artist={m.artist} line={m.line} />
    </Section>
  );
}

// The hero photo: a maker's hands at work, credited (F-02.R1a). null when no maker has a photo yet.
export async function heroMaker(index: number) {
  const makers = await listMakers(4);
  const m = makers[index % Math.max(1, makers.length)];
  return m?.artist.photoUrl ? { href: `/artists/${m.artist.id}`, photo: m.artist.photoUrl, caption: h.hands(m.artist.name, m.artist.craft, m.artist.city) } : null;
}
