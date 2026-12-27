import { Suspense } from "react";
import { Button } from "@/components/Button/Button";
import { Section } from "@/components/Section/Section";
import { SellProcess } from "@/components/SellProcess/SellProcess";
import { SellReasons } from "@/components/SellReasons/SellReasons";
import { SellTerms } from "@/components/SellTerms/SellTerms";
import { SideBand } from "@/components/SideBand/SideBand";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { copy } from "@/copy";
import { ArtistSection } from "@/features/shop/LandingSections";
import { SellHeroBlock } from "@/features/shop/ShopHeroBlock";
import { WishForm } from "@/features/wish/WishForm";

const wait = (minHeight: number) => <div aria-busy="true" style={{ minHeight }} />;

// F-03 mirrors /shop (owner, 2026-12-27): hands hero with the one indigo action; process, reasons and terms as margin
// sections; a maker who sells here; artists' questions; the band inviting buyers.
export default function SellLanding() {
  const s = copy.sell;
  const q = copy.wish.question;
  const start = <Button variant="artist" href="/sign-in?next=%2Fdashboard%2Fworks%2Fnew&side=artist">{copy.home.hero.startSelling}</Button>;
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/shop", label: s.switchToShop }} />
      <main>
        <Suspense fallback={wait(560)}><SellHeroBlock action={start} /></Suspense>
        <Section id="sell-process" title={s.process.title}><SellProcess /></Section>
        <Section id="sell-why" title={s.whyTitle}><SellReasons /></Section>
        <Section id="sell-terms" title={s.terms.title}><SellTerms /></Section>
        <Suspense fallback={wait(320)}><ArtistSection side="sell" index={0} /></Suspense>
        <Section id="ask" title={q.title} sub={q.sub}><WishForm kind="question" /></Section>
        <SideBand side="buyer" title={s.buyerBand.title} body={s.buyerBand.body} action={s.buyerBand.action} />
      </main>
    </>
  );
}
