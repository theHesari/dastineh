import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getArtistOps } from "@/api/adminDetails";
import { ArtistOpsView } from "@/features/admin/ArtistOpsView";
import { requireTeam } from "@/features/auth/session";

async function Artist({ params }: { params: Promise<{ id: string }> }) {
  await requireTeam();
  const artist = await getArtistOps((await params).id);
  if (!artist) notFound();
  return <ArtistOpsView artist={artist} />;
}

// F-21.R14: one artist.
export default function ArtistOpsPage({ params }: { params: Promise<{ id: string }> }) {
  return <Suspense fallback={<div aria-busy="true" style={{ minHeight: 240 }} />}><Artist params={params} /></Suspense>;
}
