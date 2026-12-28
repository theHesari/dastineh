"use client";
import { useId, useSyncExternalStore } from "react";
import { Carousel, CarouselContent, CarouselItem, useCarousel } from "@/components/ui/carousel";
import { Button as UiButton } from "@/components/ui/button";
import { copy } from "@/copy";
import type { Listing } from "@/types/listing";
import { Button } from "../Button/Button";
import { Icon } from "../Icon/Icon";
import { ProductCard } from "../ProductCard/ProductCard";

type Props = { id?: string; title: string; lead?: string; more?: { href: string; label: string }; works: Listing[]; morph?: boolean };

// Reduced motion: the arrows jump instead of gliding.
const query = "(prefers-reduced-motion: reduce)";
const media = () => (typeof window.matchMedia === "function" ? window.matchMedia(query) : null);
const subscribe = (on: () => void) => {
  const m = media();
  m?.addEventListener("change", on);
  return () => m?.removeEventListener("change", on);
};
const useReducedMotion = () => useSyncExternalStore(subscribe, () => media()?.matches ?? false, () => false);

// The two arrows at the end of the title row: a mouse's way along the row (hidden on touch screens and phones, which
// swipe). Each moves by the cards fully in view; at an end its arrow is disabled; a row that fits shows none.
function Arrows({ rowId }: { rowId: string }) {
  const { api, canPrev, canNext } = useCarousel();
  const jump = useReducedMotion();
  if (!canPrev && !canNext) return null;
  return (
    <span className="flex gap-2 max-sm:hidden [@media(hover:none)]:hidden">
      <UiButton variant="secondary" size="icon" aria-controls={rowId} aria-label={copy.ui.previous} disabled={!canPrev} onClick={() => api?.scrollPrev(jump)}>
        <Icon name="back" />
      </UiButton>
      <UiButton variant="secondary" size="icon" aria-controls={rowId} aria-label={copy.ui.next} disabled={!canNext} onClick={() => api?.scrollNext(jump)}>
        <Icon name="arrow" />
      </UiButton>
    </span>
  );
}

// Card widths (DESIGN-SYSTEM §10, kit row): 1.6 cards on phones, 2.5 / 3.5 on tablets, 4.5 from 1024px; the cut-off
// card says "there is more". Each item carries its gap (16 phones, 24 wider) after the card, hence the correction in
// each width: n cards and their gaps fill the row exactly.
const item = [
  "ps-0 pe-4 sm:pe-6",
  "basis-[calc((100%+9.6px)/1.6)] sm:basis-[calc((100%+12px)/2.5)] min-[768px]:basis-[calc((100%+12px)/3.5)] min-[1024px]:basis-[calc((100%+12px)/4.5)]",
].join(" ");
// Every stop puts a card's start on the content line, 8px in from the row's own start (room for the focus ring).
const ROOM = 8;
const opts = { slidesToScroll: "auto", align: () => ROOM } as const;

// A section whose content is one row of works that slides sideways (ui/carousel, embla): drag, swipe, the arrows, the
// arrow keys, or Tab (the focused card is brought into view). The row starts on the content's start line and runs to
// the screen's end edge; in RTL it starts on the right and «کار بعدی» moves it toward the left.
export function ProductRow({ id, title, lead, more, works, morph = true }: Props) {
  const own = useId();
  const base = id ?? `row-${own.replace(/:/g, "")}`;
  return (
    <section className="pt-(--section)">
      <Carousel opts={opts} aria-label={undefined} aria-labelledby={`${base}-title`} className="gap-6">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t-2 border-ink pt-4">
            <div className="grid gap-2">
              <h2 id={`${base}-title`}>{title}</h2>
              {lead && <p className="text-body text-stone">{lead}</p>}
            </div>
            <div className="flex items-center gap-4">
              {more && <Button variant="text" icon="arrow" href={more.href}>{more.label}</Button>}
              <Arrows rowId={`${base}-row`} />
            </div>
          </div>
        </div>
        {/* From the content's start line (the container's edge) to the screen's end; 8px of room keeps focus rings whole. */}
        <div id={`${base}-row`} className="ps-[calc(max(var(--margin),(100%-var(--max))/2)-8px)]">
          <CarouselContent className="ms-0 py-2 ps-2">
            {works.map((w) => (
              <CarouselItem key={w.id} className={item}>
                <ProductCard listing={w} href={`/works/${w.id}`} morph={morph} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </div>
      </Carousel>
    </section>
  );
}
