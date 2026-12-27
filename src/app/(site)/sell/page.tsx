import { Suspense } from "react";
import { Section } from "@/components/Section/Section";
import { SideBand } from "@/components/SideBand/SideBand";
import { copy } from "@/copy";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { SellArtist } from "@/features/sell/SellArtist";
import { SellHero } from "@/features/sell/SellHero";
import { SellPlans, SellRules } from "@/features/sell/SellPlans";
import { SellProcess } from "@/features/sell/SellProcess";
import { SellReasons } from "@/features/sell/SellReasons";
import styles from "@/features/sell/sell.module.css";
import { WishForm } from "@/features/wish/WishForm";

const wait = (minHeight: number) => <div aria-busy="true" style={{ minHeight }} />;

// F-03, the /shop twin in indigo (kit /sell): hands hero with the one indigo action; margin sections for the process,
// reasons, plans and terms; a maker who sells here; artists' questions; the one cream band inviting buyers.
// The header's section links land on #sell-process, #sell-terms and #ask.
export default function SellLanding() {
  const s = copy.sell;
  const q = copy.wish.question;
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/shop", label: s.switchToShop }} />
      <main>
        <Suspense fallback={wait(560)}><SellHero /></Suspense>
        <Section id="sell-process" title={s.process.title} sub={s.processLead}><SellProcess /></Section>
        <Section id="sell-why" title={s.whyTitle} sub={s.whyLead}><SellReasons /></Section>
        <Section id="sell-terms" title={s.terms.plansTitle} sub={s.plansLead}><SellPlans /></Section>
        <Section id="sell-rules" title={s.terms.title} sub={s.rulesLead}><SellRules /></Section>
        <Suspense fallback={wait(320)}><SellArtist /></Suspense>
        <Section id="ask" title={q.title} sub={q.sub}><div className={styles.ask}><WishForm kind="question" /></div></Section>
        <SideBand side="buyer" title={s.buyerBand.title} body={s.buyerBand.body} action={s.buyerBand.action} />
      </main>
    </>
  );
}
