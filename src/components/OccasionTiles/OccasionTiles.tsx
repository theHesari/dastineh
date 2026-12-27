import { CategoryTiles, type Cover } from "../CategoryTiles/CategoryTiles";
import { OccasionArt } from "../OccasionArt/OccasionArt";

// F-02.R10 (kit): one tile per active occasion, the same 4:5 tile as the types — a cover photo (its line drawing until
// one exists), its name and how many works it holds — opening the occasion page (F-19).
export function OccasionTiles({ occasions, countLabel }: { occasions: Omit<Cover, "href" | "art">[]; countLabel: string }) {
  const covers = occasions.map((o) => ({ ...o, href: `/occasions/${o.slug}`, art: <OccasionArt slug={o.slug} size="small" /> }));
  return <CategoryTiles covers={covers} countLabel={countLabel} />;
}
