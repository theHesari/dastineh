import { Suspense } from "react";
import { Section } from "@/components/Section/Section";
import { SideBand } from "@/components/SideBand/SideBand";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { copy } from "@/copy";
import { ArtistSection, CategoriesSection, FreshSection, OccasionsSection } from "@/features/shop/LandingSections";
import { ShopChips } from "@/features/shop/ShopChips";
import { ShopHeroBlock } from "@/features/shop/ShopHeroBlock";
import { WishForm } from "@/features/wish/WishForm";

const wait = (minHeight: number) => <div aria-busy="true" style={{ minHeight }} />;

// F-02 (owner's picks 2026-12-27): hands hero; margin sections — fresh works, occasions, types, an artist's line,
// "couldn't find it?"; the band inviting makers. /sell mirrors this layout (F-03).
export default function ShopLanding() {
  const s = copy.home.sections;
  const w = copy.wish.wish;
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/sell", label: copy.home.switchToSell }} />
      <main>
        <Suspense fallback={wait(560)}><ShopHeroBlock chips={<Suspense fallback={wait(44)}><ShopChips /></Suspense>} /></Suspense>
        <Suspense fallback={wait(640)}><FreshSection /></Suspense>
        <Suspense fallback={wait(240)}><OccasionsSection /></Suspense>
        <Suspense fallback={wait(320)}><CategoriesSection /></Suspense>
        <Suspense fallback={wait(320)}><ArtistSection side="buy" index={1} /></Suspense>
        <Section id="wish" title={w.title} sub={w.sub}><WishForm kind="wish" /></Section>
        <SideBand side="artist" title={s.sellTitle} body={s.sellBody} action={copy.home.hero.startSelling} />
      </main>
    </>
  );
}
