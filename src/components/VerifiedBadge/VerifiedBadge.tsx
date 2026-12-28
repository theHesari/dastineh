"use client";
import { useId, useState } from "react";
import { copy } from "@/copy";
import { Icon } from "../Icon/Icon";

type Mode = "explain" | "inline";

// F-13.R14: a rosette-tick line icon in ink (DESIGN-SYSTEM §1: badges never take the accent), never the logo (the seal
// is Dastineh's own mark, not the artist's). explain: icon and words with a disclosure (product and artist pages).
// inline: the icon alone after the maker's name on cards, named for screen readers (no button inside a link).
export function VerifiedBadge({ mode = "explain" }: { mode?: Mode }) {
  const [open, setOpen] = useState(false);
  const noteId = useId();
  if (mode === "inline") {
    return (
      <span className="ms-1 inline-grid align-[-3px] [&_svg]:text-ink" role="img" aria-label={copy.common.badge} title={copy.common.badge}>
        <Icon name="verified" size={16} />
      </span>
    );
  }
  return (
    <span className="inline-grid justify-items-start gap-1">
      <button
        type="button"
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 border-0 bg-transparent p-0 font-sans text-small leading-[1.7] font-semibold text-ink hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        aria-expanded={open}
        aria-controls={noteId}
        onClick={() => setOpen(!open)}
      >
        <Icon name="verified" />
        {copy.common.badge}
      </button>
      <span id={noteId} className="max-w-[34ch] text-caption leading-[1.6] text-stone" hidden={!open}>{copy.common.badgeNote}</span>
    </span>
  );
}
