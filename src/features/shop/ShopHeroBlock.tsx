import { LandingHero } from "@/components/LandingHero/LandingHero";
import { SearchBar } from "@/components/SearchBar/SearchBar";
import { Verse } from "@/components/Verse/Verse";
import { copy } from "@/copy";
import { heroMaker } from "./LandingSections";

// /shop and /sell heroes: the same LandingHero, each with its verse, its one action and a different maker's hands.
export async function ShopHeroBlock({ chips }: { chips: React.ReactNode }) {
  const h = copy.home.hero;
  return (
    <LandingHero id="shop-title" title={h.title} maker={await heroMaker(0)}
      verse={<Verse text={h.buyerVerse} poet={h.buyerPoet} mode="hero" />}
      action={<><SearchBar id="shop-q" action="/search" />{chips}</>} />
  );
}

export async function SellHeroBlock({ action }: { action: React.ReactNode }) {
  const h = copy.home.hero;
  return (
    <LandingHero id="sell-title" title={h.title} side="sell" maker={await heroMaker(1)}
      verse={<Verse text={h.artistVerse} poet={h.artistPoet} mode="hero" />} action={action} />
  );
}
