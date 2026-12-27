import { LandingHero } from "@/components/LandingHero/LandingHero";
import { SearchBar } from "@/components/SearchBar/SearchBar";
import { Verse } from "@/components/Verse/Verse";
import { copy } from "@/copy";
import { heroMaker } from "./LandingSections";

// /shop hero: LandingHero (the same as /sell's) with the buyer verse, the search as its one action and a maker's hands.
export async function ShopHeroBlock({ chips }: { chips: React.ReactNode }) {
  const h = copy.home.hero;
  return (
    <LandingHero id="shop-title" title={h.title} maker={await heroMaker(0)}
      verse={<Verse text={h.buyerVerse} poet={h.buyerPoet} mode="hero" />}
      action={<><SearchBar id="shop-q" action="/search" />{chips}</>} />
  );
}
