"use client";
import { useOpeningWork } from "./opening";

// Under the product photo: the smaller photo the card already loaded, so the grown photo never lands on an empty
// slot while the large one downloads (F-06.R16). Nothing on a direct visit.
export function CardPhoto({ id }: { id: string }) {
  const work = useOpeningWork((s) => (s.work?.id === id ? s.work : null));
  // eslint-disable-next-line @next/next/no-img-element -- the exact image the card already loaded
  return work ? <img src={work.src} alt="" aria-hidden="true" /> : null;
}
