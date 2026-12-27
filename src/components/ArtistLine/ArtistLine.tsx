import Image from "next/image";
import { copy } from "@/copy";
import type { Artist } from "@/types/listing";

// F-02.R12, F-03 (kit .al): a square portrait on 3 of the section's 9 columns, one sentence from the artist's own story in
// the lead size on the next 6, who said it quietly under it. Phones: the portrait on half the width. The section's
// «داستان کامل» leads to their page. /shop and /sell show the same block, each with a different maker.
export function ArtistLine({ artist, line }: { artist: Artist; line: string }) {
  return (
    <figure className="m-0 grid grid-cols-9 items-start gap-x-(--gutter) gap-y-4 max-sm:grid-cols-2">
      {artist.photoUrl && (
        <span className="relative col-span-3 aspect-square overflow-hidden rounded-none bg-cream max-sm:col-span-1 [&_img]:object-cover">
          <Image src={artist.photoUrl} alt="" fill sizes="(min-width: 900px) 20vw, 50vw" />
        </span>
      )}
      <div className="col-span-6 grid content-start gap-6 max-sm:col-span-full">
        <blockquote className="m-0 max-w-[30ch] text-lead text-balance">«{line}»</blockquote>
        <figcaption className="grid gap-1 text-body leading-[1.6] font-semibold">
          {artist.name}<span className="text-caption font-normal text-stone">{[artist.craft, artist.city].filter(Boolean).join(copy.common.listSeparator)}</span>
        </figcaption>
      </div>
    </figure>
  );
}
