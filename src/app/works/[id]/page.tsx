import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getWork } from "@/api/works";
import { ReportListing } from "@/components/ReportListing/ReportListing";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { WorkDetail } from "@/components/WorkDetail/WorkDetail";
import { copy } from "@/copy";

async function Work({ params }: { params: Promise<{ id: string }> }) {
  const work = await getWork((await params).id);
  if (!work) notFound();
  return <WorkDetail work={work} report={<ReportListing workId={work.id} />} />;
}

export default function WorkPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/sell", label: copy.home.switchToSell }} />
      <main className="container" style={{ paddingBlock: "var(--s-7)" }}>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: "60vh" }} />}>
          <Work params={params} />
        </Suspense>
      </main>
    </>
  );
}
