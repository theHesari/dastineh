import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getArtist } from "@/api/artists";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { ArtistPage as Profile } from "@/features/maker/ArtistPage";
import page from "@/features/shop/page.module.css";
import { copy } from "@/copy";

async function Artist({ params }: { params: Promise<{ id: string }> }) {
  const artist = await getArtist((await params).id);
  if (!artist) notFound();
  return <Profile artist={artist} />;
}

export default function ArtistPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/sell", label: copy.home.switchToSell }} />
      <main className={page.main}>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: "60vh" }} />}>
          <Artist params={params} />
        </Suspense>
      </main>
    </>
  );
}
