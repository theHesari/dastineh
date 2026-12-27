import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { copy } from "@/copy";
import { formatToman } from "@/lib/money";
import type { Listing } from "@/types/listing";
import { Icon, toIconName } from "../Icon/Icon";
import { VerifiedBadge } from "../VerifiedBadge/VerifiedBadge";

// DESIGN-SYSTEM §4, §6: no box — a 4:5 cream frame with square corners, then 16px, then three lines read from the start.
// F-05.R14: the photo settles to 104% on hover and keyboard focus; nothing else moves. No photo: the cream frame and the
// craft's line icon (1.5px stone at any size), never a colour block.
const sizes = "(min-width: 1200px) 282px, (min-width: 900px) 33vw, 50vw";
const photo = "object-cover transition-transform duration-(--t-calm) ease-(--ease-out) group-hover/card:[transform:scale(1.04)] group-focus-visible/card:[transform:scale(1.04)]";

// morph: the photo grows into the product page (Brand §10). Only one card per work on a page may set it.
export function ProductCard({ listing, href, morph = false }: { listing: Listing; href: string; morph?: boolean }) {
  const { id, title, price, artist, image, placeholderIcon = "image" } = listing;
  return (
    <Link
      className="group/card grid min-w-0 content-start text-start text-inherit no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      href={href}
      transitionTypes={morph ? ["open-work"] : undefined}
    >
      <span className="relative grid aspect-[4/5] max-w-full place-items-center overflow-hidden rounded-none bg-cream text-stone [&>svg_*]:[vector-effect:non-scaling-stroke]">
        {image && morph ? (
          <ViewTransition name={`work-${id}`} share="morph" default="none"><Image className={photo} src={image.src} alt={image.alt} fill sizes={sizes} /></ViewTransition>
        ) : image ? <Image className={photo} src={image.src} alt={image.alt} fill sizes={sizes} /> : <Icon name={toIconName(placeholderIcon)} size={64} />}
      </span>
      <span className="grid min-w-0 gap-1 pt-4">
        <span className="line-clamp-2 text-small leading-[1.7] font-semibold wrap-anywhere group-hover/card:underline group-hover/card:underline-offset-4 group-focus-visible/card:underline group-focus-visible/card:underline-offset-4">{title}</span>
        <span className="flex flex-wrap items-center gap-1 text-caption leading-[1.6] text-stone">
          <span className="min-w-0 wrap-anywhere"><bdi>{artist.name}</bdi>{artist.verified && <VerifiedBadge mode="inline" />}{artist.city && <>{copy.common.metaSeparator}<bdi>{artist.city}</bdi></>}</span>
        </span>
        <span className="text-small leading-[1.7] font-semibold tabular-nums">
          <bdi>{formatToman(price)}</bdi><small className="ms-1 text-caption font-normal text-stone">{copy.common.toman}</small>
        </span>
      </span>
    </Link>
  );
}
