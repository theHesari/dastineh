import { Suspense } from "react";
import { SellBand } from "@/components/SellBand/SellBand";
import { Section } from "@/components/Section/Section";
import { ShopHero } from "@/components/ShopHero/ShopHero";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { copy } from "@/copy";
import { RecentStrip } from "@/features/shop/RecentStrip";
import { ShopChips } from "@/features/shop/ShopChips";
import { CategoriesSection, MakerSection, OccasionsSection, Showcase } from "@/features/shop/LandingSections";
import { WishForm } from "@/features/wish/WishForm";

const wait = (minHeight: number) => <div aria-busy="true" style={{ minHeight }} />;

// F-02: hero, then fresh works, occasions, types of work, a maker, "tell us what you couldn't find", and the way in for makers.
export default function ShopLanding() {
  const s = copy.home.sections;
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/sell", label: copy.home.switchToSell }} />
      <main>
        <ShopHero chips={<Suspense fallback={wait(44)}><ShopChips /></Suspense>} shelf={<Suspense fallback={wait(240)}><Showcase /></Suspense>} />
        <Suspense fallback={wait(400)}><RecentStrip /></Suspense>
        <Suspense fallback={wait(240)}><OccasionsSection /></Suspense>
        <Suspense fallback={wait(320)}><CategoriesSection /></Suspense>
        <Suspense fallback={wait(480)}><MakerSection /></Suspense>
        <Section id="wish" title={copy.wish.title} sub={copy.wish.sub}>
          <WishForm />
        </Section>
        <SellBand title={s.sellTitle} body={s.sellBody} action={copy.home.hero.startSelling} />
      </main>
    </>
  );
}
