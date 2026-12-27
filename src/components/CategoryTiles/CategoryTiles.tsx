import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { toPersianDigits } from "@/lib/digits";
import { Icon } from "../Icon/Icon";

export type Cover = { slug: string; name: string; count: number; href: string; image?: { src: string; alt: string }; art?: ReactNode };

// DESIGN-SYSTEM §4–§6 (kit tile): the same 4:5 cream frame as a work, then 16px, the name and how many works it holds.
// No box; on hover the photo (or drawing) settles to 104%, nothing else moves; the name underlines (never the accent).
// Three across at every width, so none is left alone.
const settle = "transition-transform duration-(--t-calm) ease-(--ease-out) group-hover/tile:[transform:scale(1.04)] group-focus-visible/tile:[transform:scale(1.04)]";

const frame = [
  "relative grid aspect-[4/5] place-items-center overflow-hidden rounded-none bg-cream text-stone",
  "[&>svg]:h-auto [&>svg]:w-[56%] [&>svg]:transition-transform [&>svg]:duration-(--t-calm) [&>svg]:ease-(--ease-out)",
  "group-hover/tile:[&>svg]:[transform:scale(1.04)] group-focus-visible/tile:[&>svg]:[transform:scale(1.04)]",
].join(" ");

// F-02.R10, R13: each type of work or occasion with a cover photo and how many works it holds; opens its results.
// Without a photo the cream frame keeps a drawing (the occasion's, or the image icon).
export function CategoryTiles({ covers, countLabel }: { covers: Cover[]; countLabel: string }) {
  return (
    <ul className="m-0 grid list-none grid-cols-3 gap-6 p-0">
      {covers.map((c) => (
        <li key={c.slug}>
          <Link className="group/tile grid content-start text-start text-inherit no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink" href={c.href}>
            <span className={frame}>
              {c.image ? <Image className={`object-cover ${settle}`} src={c.image.src} alt="" fill sizes="(min-width: 900px) 280px, 33vw" /> : c.art ?? <Icon name="image" size={48} />}
            </span>
            <span className="grid min-w-0 gap-1 pt-4">
              <span className="text-body leading-[1.6] font-semibold group-hover/tile:underline group-hover/tile:underline-offset-4 group-focus-visible/tile:underline group-focus-visible/tile:underline-offset-4 max-sm:text-small max-sm:leading-[1.7]">{c.name}</span>
              <span className="text-caption leading-[1.6] text-stone">{toPersianDigits(c.count)} {countLabel}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
