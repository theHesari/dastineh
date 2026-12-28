"use client";
import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { Carousel, CarouselContent, CarouselItem, useCarousel } from "@/components/ui/carousel";
import { Button as UiButton } from "@/components/ui/button";
import { copy } from "@/copy";
import type { Listing } from "@/types/listing";

// The artist's works in «حساب من» (DESIGN-SYSTEM §10, kit): the shared ProductRow's sliding row — same head, card
// widths, start line and arrows — with each card's «ویرایش» under it (F-12.R24), which ProductRow has no place for.
// children: what follows the row in the content column (the empty state, the works the team hid).
const ID = "dash-works";
const query = "(prefers-reduced-motion: reduce)";
const media = () => (typeof window.matchMedia === "function" ? window.matchMedia(query) : null);
const subscribe = (on: () => void) => {
  const m = media();
  m?.addEventListener("change", on);
  return () => m?.removeEventListener("change", on);
};
const useReducedMotion = () => useSyncExternalStore(subscribe, () => media()?.matches ?? false, () => false);

function Arrows() {
  const { api, canPrev, canNext } = useCarousel();
  const jump = useReducedMotion();
  if (!canPrev && !canNext) return null;
  return (
    <span className="flex gap-2 max-sm:hidden [@media(hover:none)]:hidden">
      <UiButton variant="secondary" size="icon" aria-controls={`${ID}-row`} aria-label={copy.ui.previous} disabled={!canPrev} onClick={() => api?.scrollPrev(jump)}>
        <Icon name="back" />
      </UiButton>
      <UiButton variant="secondary" size="icon" aria-controls={`${ID}-row`} aria-label={copy.ui.next} disabled={!canNext} onClick={() => api?.scrollNext(jump)}>
        <Icon name="arrow" />
      </UiButton>
    </span>
  );
}

// ProductRow's widths: 1.6 cards on phones, 2.5 / 3.5 on tablets, 4.5 from 1024px; each item carries its gap.
const item = [
  "ps-0 pe-4 sm:pe-6",
  "basis-[calc((100%+9.6px)/1.6)] sm:basis-[calc((100%+12px)/2.5)] min-[768px]:basis-[calc((100%+12px)/3.5)] min-[1024px]:basis-[calc((100%+12px)/4.5)]",
].join(" ");
const opts = { slidesToScroll: "auto", align: () => 8 } as const;

export function WorksRow({ works, children }: { works: Listing[]; children?: ReactNode }) {
  const d = copy.dashboard;
  return (
    <section id={ID} className="pt-(--section)">
      <Carousel opts={opts} aria-label={undefined} aria-labelledby={`${ID}-title`} className="gap-6">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t-2 border-ink pt-4">
            <div className="grid gap-2">
              <h2 id={`${ID}-title`}>{d.myWorks}</h2>
              <p className="text-body text-stone">{d.worksSub}</p>
            </div>
            <Arrows />
          </div>
        </div>
        {works.length > 0 && (
          <div id={`${ID}-row`} className="ps-[calc(max(var(--margin),(100%-var(--max))/2)-8px)]">
            <CarouselContent className="ms-0 py-2 ps-2">
              {works.map((w) => (
                <CarouselItem key={w.id} className={item}>
                  <div className="grid content-start justify-items-start gap-1 *:first:w-full">
                    <ProductCard listing={w} href={`/works/${w.id}`} morph />
                    <Button variant="text" href={`/dashboard/works/${w.id}/edit`} aria-label={d.editWorkOf(w.title)} className="px-0">{d.editWork}</Button>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </div>
        )}
      </Carousel>
      {children && <div className="container grid gap-6 pt-6">{children}</div>}
    </section>
  );
}
