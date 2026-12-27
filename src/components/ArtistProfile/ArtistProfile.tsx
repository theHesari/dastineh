import { copy } from "@/copy";
import { firstSentence } from "@/lib/firstSentence";
import type { ArtistDetail } from "@/types/listing";
import { Button } from "../Button/Button";
import { EmptyState } from "../EmptyState/EmptyState";
import { LandingHero } from "../LandingHero/LandingHero";
import { ProductList } from "../ProductList/ProductList";
import { Section } from "../Section/Section";
import { VerifiedBadge } from "../VerifiedBadge/VerifiedBadge";
import styles from "./ArtistProfile.module.css";

// F-07 (owner, 2026-12-27), built from kit pieces: the landing hero (name, craft، city, signature, badge and the first
// line of their story beside the workshop photo), then margin sections for the rest of the story and their works.
export function ArtistProfile({ artist }: { artist: ArtistDetail }) {
  const p = copy.about.profile;
  const bio = artist.bio?.trim() ?? "";
  const line = bio ? firstSentence(bio) : "";
  const rest = bio.slice(bio.indexOf(line) + line.length).trim();
  return (
    <>
      <LandingHero id="artist-name" photo={artist.photoUrl ? { src: artist.photoUrl } : null}>
        <h1 id="artist-name" className={styles.name}>{artist.name}</h1>
        {(artist.craft || artist.city) && <p className={styles.meta}><bdi>{[artist.craft, artist.city].filter(Boolean).join(copy.common.metaSeparator)}</bdi></p>}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {artist.signatureUrl && <img className={styles.signImg} src={artist.signatureUrl} alt="" />}
        {artist.verified && <VerifiedBadge />}
        {line && <p className={styles.line}>«{line}»</p>}
      </LandingHero>
      {rest && (
        <Section id="artist-about" title={p.story(artist.name)} sub={p.storySub}>
          <p className={styles.story}>{rest}</p>
        </Section>
      )}
      <Section id="artist-works" title={copy.common.artist.works(artist.name)} sub={p.worksSub}>
        {artist.works.length ? (
          <ProductList works={artist.works} rows={6} fill />
        ) : (
          <EmptyState text={copy.common.artist.noWorks(artist.name)} actions={<Button variant="ghost" icon="arrow" href="/shop">{copy.common.artist.browseAll}</Button>} />
        )}
      </Section>
    </>
  );
}
