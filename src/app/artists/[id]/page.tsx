import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getArtist } from "@/api/artists";
import { ArtistProfile } from "@/components/ArtistProfile/ArtistProfile";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { copy } from "@/copy";

async function Artist({ params }: { params: Promise<{ id: string }> }) {
  const artist = await getArtist((await params).id);
  if (!artist) notFound();
  return <ArtistProfile artist={artist} />;
}

export default function ArtistPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/sell", label: copy.home.switchToSell }} />
      <main className="container page-center" style={{ paddingBlock: "var(--s-7)" }}>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: "60vh" }} />}>
          <Artist params={params} />
        </Suspense>
      </main>
    </>
  );
}
