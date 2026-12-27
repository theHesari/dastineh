"use client";

import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useState, type ComponentProps, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { useDirection } from "./direction";
import { uiLabels } from "./labels";

// Horizontal product rows (DESIGN-SYSTEM §6 grid gaps): items snap to the inline start, 24px apart; the row scrolls by
// drag, swipe, the arrow buttons or the keyboard. Direction comes from DirectionProvider, so in RTL the row starts on
// the right, «بعدی» moves it toward the left and ArrowLeft means "next".
type CarouselApi = UseEmblaCarouselType[1];
type Options = Parameters<typeof useEmblaCarousel>[0];
type Context = { carouselRef: UseEmblaCarouselType[0]; api: CarouselApi; prev: () => void; next: () => void; canPrev: boolean; canNext: boolean };

const CarouselContext = createContext<Context | null>(null);

function useCarousel() {
  const ctx = useContext(CarouselContext);
  if (!ctx) throw new Error("useCarousel must be used within <Carousel>");
  return ctx;
}

function Carousel({
  opts,
  setApi,
  className,
  children,
  ...props
}: ComponentProps<"div"> & { opts?: Options; setApi?: (api: CarouselApi) => void }) {
  const dir = useDirection();
  const [carouselRef, api] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", direction: dir, ...opts });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const prev = useCallback(() => api?.scrollPrev(), [api]);
  const next = useCallback(() => api?.scrollNext(), [api]);

  useEffect(() => {
    if (!api) return;
    setApi?.(api);
    const update = () => {
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };
    update();
    api.on("reInit", update).on("select", update);
    return () => void api.off("reInit", update).off("select", update);
  }, [api, setApi]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const forward = (e.key === "ArrowRight") === (dir !== "rtl");
    if (forward) next();
    else prev();
  };

  return (
    <CarouselContext.Provider value={{ carouselRef, api, prev, next, canPrev, canNext }}>
      <div
        data-slot="carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label={uiLabels.carousel}
        onKeyDownCapture={onKeyDown}
        className={cn("relative flex flex-col gap-4", className)}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

function CarouselContent({ className, ...props }: ComponentProps<"div">) {
  const { carouselRef } = useCarousel();
  return (
    <div ref={carouselRef} data-slot="carousel-viewport" className="overflow-hidden">
      <div data-slot="carousel-content" className={cn("-ms-6 flex touch-pan-y", className)} {...props} />
    </div>
  );
}

// Width per item comes from the row: e.g. className="basis-1/2 md:basis-1/3 lg:basis-1/4" (2 · 3 · 4 cards, §6).
function CarouselItem({ className, ...props }: ComponentProps<"div">) {
  return <div role="group" aria-roledescription={uiLabels.slide} data-slot="carousel-item" className={cn("min-w-0 shrink-0 grow-0 basis-full ps-6", className)} {...props} />;
}

function CarouselPrevious({ className, ...props }: ComponentProps<typeof Button>) {
  const { prev, canPrev } = useCarousel();
  return (
    <Button data-slot="carousel-previous" variant="secondary" size="icon" aria-label={uiLabels.previous} disabled={!canPrev} onClick={prev} className={className} {...props}>
      <ChevronLeftIcon strokeWidth={1.5} className="rtl:rotate-180" aria-hidden />
    </Button>
  );
}

function CarouselNext({ className, ...props }: ComponentProps<typeof Button>) {
  const { next, canNext } = useCarousel();
  return (
    <Button data-slot="carousel-next" variant="secondary" size="icon" aria-label={uiLabels.next} disabled={!canNext} onClick={next} className={className} {...props}>
      <ChevronRightIcon strokeWidth={1.5} className="rtl:rotate-180" aria-hidden />
    </Button>
  );
}

// The two arrows side by side, previous first (so at the inline start), e.g. in the section's title row.
function CarouselControls({ className, ...props }: ComponentProps<"div">) {
  return (
    <div data-slot="carousel-controls" className={cn("flex items-center gap-2", className)} {...props}>
      <CarouselPrevious />
      <CarouselNext />
    </div>
  );
}

export { Carousel, CarouselContent, CarouselControls, CarouselItem, CarouselNext, CarouselPrevious, useCarousel, type CarouselApi };
