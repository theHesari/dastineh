import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Maker = { href: string; photo: string; caption: string };
type Props = { id: string; title: string; verse: ReactNode; action: ReactNode; maker?: Maker | null; side?: "buy" | "sell" };

// The verse is the landing heading: display voice and size (DESIGN-SYSTEM §2); its poet in caption.
const text = [
  "col-span-7 grid min-w-0 justify-items-start gap-6 text-start max-md:col-span-full [&>form]:w-full [&>form]:max-w-140",
  "[&_blockquote_p]:text-start [&_blockquote_p]:font-display [&_blockquote_p]:text-display [&_blockquote_p]:leading-[1.25] [&_blockquote_p]:font-extrabold",
  "[&_blockquote_cite]:text-caption [&_blockquote_cite]:leading-[1.6]",
].join(" ");

// F-02.R1a / F-03 (owner's pick 2026-12-27, kit hero): verse and the page's one action on 7 columns from the start edge;
// a maker's hands in the 4:5 cream frame on the last 5, credited and linked to their page. Phones and tablets: text
// first, the photo under it. Never centred (§3). The same component opens /shop and /sell; only the accent differs.
export function LandingHero({ id, title, verse, action, maker, side = "buy" }: Props) {
  return (
    <section className={cn("container grid-12 items-center gap-y-8 pt-(--page-top)", side === "sell" && "side-artist")} aria-labelledby={id}>
      <div className={text}>
        <h1 id={id} className="visually-hidden">{title}</h1>
        {verse}
        {action}
      </div>
      {maker && (
        <figure className="col-[8/span_5] m-0 grid min-w-0 gap-2 max-md:col-span-full max-md:max-w-120">
          <span className="relative block aspect-[4/5] overflow-hidden rounded-none bg-cream">
            <Image className="object-cover" src={maker.photo} alt="" fill priority sizes="(min-width: 900px) 40vw, 100vw" />
          </span>
          <figcaption>
            <Link className="text-caption leading-[1.6] text-stone no-underline hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink" href={maker.href}>{maker.caption}</Link>
          </figcaption>
        </figure>
      )}
    </section>
  );
}
