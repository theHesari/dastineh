import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getOccasion, listOccasions } from "@/api/taxonomy";
import { searchWorks } from "@/api/works";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { LinkChips } from "@/components/LinkChips/LinkChips";
import { OccasionArt } from "@/components/OccasionArt/OccasionArt";
import { ResultsGrid } from "@/components/ResultsGrid/ResultsGrid";
import { Verse } from "@/components/Verse/Verse";
import { copy } from "@/copy";
import { SiteHeader } from "@/features/cart/SiteHeader";

type Params = Promise<{ slug: string }>;

// F-19: verse hero only when approved (Brand §4), concept line art, the occasion's works, a next step when empty.
async function Occasion({ params }: { params: Params }) {
  const occasion = await getOccasion((await params).slug);
  if (!occasion) notFound();
  const [{ works }, all] = await Promise.all([searchWorks({ occasion: occasion.slug }), listOccasions()]);
  const verse = copy.occasions.verses[occasion.slug];
  const others = all.filter((o) => o.slug !== occasion.slug).map((o) => ({ name: o.name, href: `/occasions/${o.slug}` }));
  return (
    <>
      <OccasionArt slug={occasion.slug} />
      <h1 className={verse ? "visually-hidden" : undefined}>{occasion.name}</h1>
      {verse && <Verse text={verse.text} poet={verse.poet} mode="hero" />}
      {works.length ? (
        <ResultsGrid works={works} />
      ) : (
        <EmptyState text={copy.occasions.empty} actions={<LinkChips id="occ-others" label={copy.occasions.others} chips={others} />} />
      )}
    </>
  );
}

export default function OccasionPage({ params }: { params: Params }) {
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/sell", label: copy.home.switchToSell }} />
      <main className="container page-center" style={{ gap: "var(--s-6)", paddingBlock: "var(--s-8)" }}>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: "60vh" }} />}>
          <Occasion params={params} />
        </Suspense>
      </main>
    </>
  );
}
