import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Listing } from "@/types/listing";
import { ProductCard } from "../ProductCard/ProductCard";

// fill: equal columns across the given width (inside a landing Section) instead of fixed centred columns.
// cardAction: something under each card (the artist's own «ویرایش» in «حساب من», F-12.R24).
type Props = { works: Listing[]; fill?: boolean; cardAction?: (work: Listing) => ReactNode };

// DESIGN-SYSTEM §6: 2 columns on phones, 3 from 900px, 4 from 1200px; 24px gaps; rows start at the start edge.
// fill (inside a margin Section, 9 of 12 columns): three per row from 600px, so cards land on column lines.
export function ResultsGrid({ works, fill = false, cardAction }: Props) {
  return (
    <div className={cn("grid grid-cols-2 justify-start gap-6", fill ? "sm:grid-cols-3" : "md:grid-cols-3 lg:grid-cols-4")}>
      {works.map((w) => cardAction
        // A card with its action under it: the action starts at the card's edge.
        ? <div key={w.id} className="grid content-start justify-items-start gap-1 *:first:w-full"><ProductCard listing={w} href={`/works/${w.id}`} morph />{cardAction(w)}</div>
        : <ProductCard key={w.id} listing={w} href={`/works/${w.id}`} morph />)}
    </div>
  );
}
