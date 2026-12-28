import Image from "next/image";
import { Breadcrumb } from "@/components/Breadcrumb/Breadcrumb";
import { Button } from "@/components/Button/Button";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { Icon } from "@/components/Icon/Icon";
import { ProductRow } from "@/components/ProductRow/ProductRow";
import { Section } from "@/components/Section/Section";
import { VerifiedBadge } from "@/components/VerifiedBadge/VerifiedBadge";
import { copy } from "@/copy";
import { homeCrumb } from "@/features/shop/crumbs";
import type { ArtistDetail } from "@/types/listing";

// F-07, DESIGN-SYSTEM v2: breadcrumb → a square portrait (1:1 cream frame) on 3 columns beside name, craft · city,
// signature and badge on the next 6, both on one top line; then their story as a margin section and their works in one
// sliding row (§10). Everything reads from the start.
export function ArtistPage({ artist }: { artist: ArtistDetail }) {
  const meta = [artist.craft, artist.city].filter(Boolean).join(copy.common.metaSeparator);
  const works = copy.common.artist.works(artist.name);
  return (
    <>
      <div className="container">
        <Breadcrumb items={[homeCrumb, { label: artist.name }]} />
        <header className="grid gap-6 pt-6 text-start sm:grid-cols-12 sm:items-start sm:gap-x-(--gutter)">
          <span className="relative grid aspect-square w-[min(100%,240px)] place-items-center overflow-hidden rounded-none bg-cream text-stone sm:col-span-3 sm:w-full [&_img]:object-cover [&>svg_*]:[vector-effect:non-scaling-stroke]">
            {artist.photoUrl ? <Image src={artist.photoUrl} alt="" fill priority sizes="(min-width: 900px) 282px, 50vw" /> : <Icon name="user" size={48} />}
          </span>
          <div className="grid min-w-0 content-start justify-items-start gap-2 sm:col-span-6 sm:pt-2">
            <h1 className="wrap-anywhere">{artist.name}</h1>
            {meta && <p className="text-lead leading-[1.6] text-stone"><bdi>{meta}</bdi></p>}
            {/* eslint-disable-next-line @next/next/no-img-element -- the artist's drawn signature, any size */}
            {artist.signatureUrl && <img className="mt-2 h-12 w-auto" src={artist.signatureUrl} alt="" />}
            {artist.verified && <VerifiedBadge />}
          </div>
        </header>
      </div>
      {artist.bio && (
        <Section id="artist-about" title={copy.about.heading(artist.name)}>
          {/* The story reads like a letter: paragraphs kept, one comfortable measure. */}
          <p className="max-w-[65ch] text-body leading-[1.8] whitespace-pre-line">{artist.bio}</p>
        </Section>
      )}
      {artist.works.length ? (
        <ProductRow id="artist-works" title={works} works={artist.works} />
      ) : (
        <Section id="artist-works" title={works}>
          <EmptyState text={copy.common.artist.noWorks(artist.name)} actions={<Button variant="text" icon="arrow" href="/shop">{copy.common.artist.browseAll}</Button>} />
        </Section>
      )}
    </>
  );
}
