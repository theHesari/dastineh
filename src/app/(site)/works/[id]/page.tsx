import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getWork } from "@/api/works";
import { AddToCart } from "@/features/cart/AddToCart";
import { ReportListing } from "@/features/report/ReportListing";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { CardPhoto } from "@/features/works/CardPhoto";
import { FromArtist } from "@/features/works/FromArtist";
import { OwnerEdit } from "@/features/works/OwnerEdit";
import { ProductPage } from "@/features/works/ProductPage";
import { RevealDetails } from "@/features/works/RevealDetails";
import { WorkPreview } from "@/features/works/WorkPreview";
import { copy } from "@/copy";
import page from "@/features/shop/page.module.css";

async function Work({ params }: { params: Promise<{ id: string }> }) {
  const work = await getWork((await params).id);
  if (!work) notFound();
  return (
    <div>
      <ProductPage work={work} cardPhoto={CardPhoto} addToCart={<AddToCart workId={work.id} title={work.title} stock={work.stock} />} report={<ReportListing workId={work.id} />}
        owner={<Suspense fallback={null}><OwnerEdit workId={work.id} /></Suspense>} />
      <Suspense fallback={null}><FromArtist artistId={work.artist.id} workId={work.id} /></Suspense>
    </div>
  );
}

// F-06: breadcrumb → photo │ details, then the maker's other works (DESIGN-SYSTEM §6).
export default function WorkPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/sell", label: copy.home.switchToSell }} />
      <main className={page.main}>
        <Suspense fallback={<WorkPreview />}>
          <RevealDetails><Work params={params} /></RevealDetails>
        </Suspense>
      </main>
    </>
  );
}
