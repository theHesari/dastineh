import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getWork } from "@/api/works";
import { AddToCart } from "@/features/cart/AddToCart";
import { ReportListing } from "@/features/report/ReportListing";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { WorkDetail } from "@/components/WorkDetail/WorkDetail";
import { CardPhoto } from "@/features/works/CardPhoto";
import { RevealDetails } from "@/features/works/RevealDetails";
import { WorkPreview } from "@/features/works/WorkPreview";
import { copy } from "@/copy";

async function Work({ params }: { params: Promise<{ id: string }> }) {
  const work = await getWork((await params).id);
  if (!work) notFound();
  return <WorkDetail work={work} cardPhoto={CardPhoto} addToCart={<AddToCart workId={work.id} title={work.title} stock={work.stock} />} report={<ReportListing workId={work.id} />} />;
}

export default function WorkPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/sell", label: copy.home.switchToSell }} />
      <main className="container page-center page-pad">
        <Suspense fallback={<WorkPreview />}>
          <RevealDetails><Work params={params} /></RevealDetails>
        </Suspense>
      </main>
    </>
  );
}
