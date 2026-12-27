"use client";
import { create } from "zustand";

// F-06.R16: the work a buyer just opened from a card, with the photo the card was showing, so the product page can
// show that photo in its place at once and the browser can grow the card photo into it.
export type OpeningWork = { id: string; src: string; alt: string };

export const useOpeningWork = create<{ work: OpeningWork | null }>(() => ({ work: null }));

// Clicks on links to /works/<id> only (other clicks leave it alone): the first image inside the link.
export function rememberOpening(e: MouseEvent) {
  const link = (e.target as Element | null)?.closest?.('a[href^="/works/"]');
  if (!link) return;
  const img = link.querySelector("img");
  const id = link.getAttribute("href")?.split("/")[2];
  useOpeningWork.setState({ work: id && img?.currentSrc ? { id, src: img.currentSrc, alt: img.alt } : null });
}
