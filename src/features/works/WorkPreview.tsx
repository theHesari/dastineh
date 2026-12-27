"use client";
import { WorkDetailSkeleton } from "@/components/WorkDetail/WorkDetailSkeleton";
import { useOpeningWork } from "./opening";

// The product page's loading state: when the buyer came from a card, the card's photo already sits in the photo slot
// (same view-transition name), so it can grow there while the details load (F-06.R16). A direct visit has no
// remembered card (the store starts empty), so it shows the plain skeleton.
export function WorkPreview() {
  const work = useOpeningWork((s) => s.work);
  return <WorkDetailSkeleton photo={work ?? undefined} />;
}
