import { Suspense } from "react";
import { Button } from "@/components/Button/Button";
import { Section } from "@/components/Section/Section";
import { copy } from "@/copy";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { SellArtist } from "@/features/sell/SellArtist";
import { SellHero } from "@/features/sell/SellHero";
import { PlansBand, SellPlans, SellRules } from "@/features/sell/SellPlans";
import { SellProcess } from "@/features/sell/SellProcess";
import { SellReasons } from "@/features/sell/SellReasons";
import { WishForm } from "@/features/wish/WishForm";

const wait = (minHeight: number) => <div aria-busy="true" style={{ minHeight }} />;

// F-03, the owner's pick «الف» (DESIGN-SYSTEM §10, kit /sell): the hands hero with the one indigo action; the process as a
// numbered timeline; a maker who sells here; the reasons as large figures; the plans on the page's one band
// (indigo-tint); the terms; artists' questions; a plain closing section inviting buyers (no second band).
// The header's section links land on #sell-process, #sell-terms (the plans) and #ask.
export default function SellLanding() {
  const s = copy.sell;
  const q = copy.wish.question;
  const b = s.buyerBand;
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/shop", label: s.switchToShop }} />
      <main>
        <Suspense fallback={wait(560)}><SellHero /></Suspense>
        <Section id="sell-process" title={s.process.title} sub={s.processLead}><SellProcess /></Section>
        <Suspense fallback={wait(320)}><SellArtist /></Suspense>
        <Section id="sell-why" title={s.whyTitle} sub={s.whyLead}><SellReasons /></Section>
        <PlansBand><Section id="sell-terms" title={s.terms.plansTitle} sub={s.plansLead}><SellPlans /></Section></PlansBand>
        <Section id="sell-rules" title={s.terms.title} sub={s.rulesLead}><SellRules /></Section>
        <Section id="ask" title={q.title} sub={q.sub}><div className="max-w-140"><WishForm kind="question" /></div></Section>
        <Section id="sell-shop" title={b.title} sub={b.body}>
          <div><Button variant="secondary" icon="arrow" href="/go/shop" prefetch={false}>{b.action}</Button></div>
        </Section>
      </main>
    </>
  );
}
