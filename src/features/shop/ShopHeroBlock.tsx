import { LandingHero } from "@/components/LandingHero/LandingHero";
import { SearchBar } from "@/components/SearchBar/SearchBar";
import { Verse } from "@/components/Verse/Verse";
import { copy } from "@/copy";
import { heroMaker } from "./LandingSections";

// /shop and /sell heroes: the same LandingHero, each with its verse, its one action and a different maker's hands.
export async function ShopHeroBlock({ chips }: { chips: React.ReactNode }) {
  const h = copy.home.hero;
  return (
    <LandingHero id="shop-title" title={h.title} photo={await heroMaker(0)}>
      <Verse text={h.buyerVerse} poet={h.buyerPoet} mode="hero" />
      <SearchBar id="shop-q" action="/search" />
      {chips}
    </LandingHero>
  );
}

export async function SellHeroBlock({ action }: { action: React.ReactNode }) {
  const h = copy.home.hero;
  return (
    <LandingHero id="sell-title" title={h.title} side="sell" photo={await heroMaker(2)}>
      <Verse text={h.artistVerse} poet={h.artistPoet} mode="hero" />
      {action}
    </LandingHero>
  );
}
