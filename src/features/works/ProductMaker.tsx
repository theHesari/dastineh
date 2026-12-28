import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon/Icon";
import { copy } from "@/copy";
import type { Artist } from "@/types/listing";

// F-07.R9: who made it — a square portrait in its cream frame, name, craft · city, the first lines of their story.
export function ProductMaker({ artist, bio, href }: { artist: Artist; bio: string | null; href: string }) {
  const meta = [artist.craft, artist.city].filter(Boolean).join(copy.common.metaSeparator);
  return (
    <div className="grid w-full grid-cols-[96px_minmax(0,1fr)] items-start gap-4">
      <Link href={href} className="relative grid aspect-square place-items-center overflow-hidden rounded-none bg-cream text-stone [&_img]:object-cover" tabIndex={-1} aria-hidden="true">
        {artist.photoUrl ? <Image src={artist.photoUrl} alt="" fill sizes="96px" /> : <Icon name="user" size={32} />}
      </Link>
      <div className="grid min-w-0 justify-items-start gap-1">
        <Link href={href} className="font-semibold no-underline wrap-anywhere hover:underline hover:underline-offset-4">{artist.name}</Link>
        {meta && <span className="caption"><bdi>{meta}</bdi></span>}
        {/* eslint-disable-next-line @next/next/no-img-element -- the artist's drawn signature, any size */}
        {artist.signatureUrl && <img className="h-10 w-auto" src={artist.signatureUrl} alt="" />}
        {bio && <p className="line-clamp-3 text-small leading-[1.7]">{bio.split("\n")[0]}</p>}
        <Link href={href} className="inline-flex min-h-11 items-center gap-2 text-small leading-[1.8] font-semibold no-underline hover:underline hover:underline-offset-4">{copy.about.readMore(artist.name)}<Icon name="arrow" size={20} /></Link>
      </div>
    </div>
  );
}
