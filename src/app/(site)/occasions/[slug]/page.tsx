import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getOccasion, listOccasions } from "@/api/taxonomy";
import { searchWorks } from "@/api/works";
import { Breadcrumb } from "@/components/Breadcrumb/Breadcrumb";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { LinkChips } from "@/components/LinkChips/LinkChips";
import { OccasionArt } from "@/components/OccasionArt/OccasionArt";
import { ResultsGrid } from "@/components/ResultsGrid/ResultsGrid";
import { Verse } from "@/components/Verse/Verse";
import { copy } from "@/copy";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { homeCrumb, occasionsCrumb } from "@/features/shop/crumbs";

type Params = Promise<{ slug: string }>;

// F-19: breadcrumb, the occasion's name with its approved verse (Brand §4) and line drawing, its works, a next step when empty.
async function Occasion({ params }: { params: Params }) {
  const occasion = await getOccasion((await params).slug);
  if (!occasion) notFound();
  const [{ works }, all] = await Promise.all([searchWorks({ occasion: occasion.slug }), listOccasions()]);
  const verse = copy.occasions.verses[occasion.slug];
  const others = all.filter((o) => o.slug !== occasion.slug).map((o) => ({ name: o.name, href: `/occasions/${o.slug}` }));
  return (
    <>
      <Breadcrumb items={[homeCrumb, occasionsCrumb, { label: occasion.name }]} />
      {/* Title and its verse on 7 columns, the drawing on the last 3 (hidden on phones); the verse keeps its two lines in ink. */}
      <header className="grid items-end gap-6 pt-6 pb-(--stack) text-start sm:grid-cols-12 sm:gap-x-(--gutter)">
        <div className="grid min-w-0 justify-items-start gap-4 sm:col-span-7 [&_blockquote_p]:whitespace-pre-line [&_blockquote_p]:text-ink">
          <h1>{occasion.name}</h1>
          {verse && <Verse text={verse.text} poet={verse.poet} />}
        </div>
        <div className="justify-self-start max-sm:hidden sm:[grid-column:10/span_3] sm:justify-self-end"><OccasionArt slug={occasion.slug} /></div>
      </header>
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
      <main className="container pb-(--section)">
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: "60vh" }} />}>
          <Occasion params={params} />
        </Suspense>
      </main>
    </>
  );
}
