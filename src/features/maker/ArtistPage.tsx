import Image from "next/image";
import { Breadcrumb } from "@/components/Breadcrumb/Breadcrumb";
import { Button } from "@/components/Button/Button";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { Icon } from "@/components/Icon/Icon";
import { ResultsGrid } from "@/components/ResultsGrid/ResultsGrid";
import { Section } from "@/components/Section/Section";
import { VerifiedBadge } from "@/components/VerifiedBadge/VerifiedBadge";
import { copy } from "@/copy";
import { homeCrumb } from "@/features/shop/crumbs";
import type { ArtistDetail } from "@/types/listing";
import styles from "./ArtistPage.module.css";

// F-07, DESIGN-SYSTEM v2: breadcrumb → a square portrait on 3 columns beside name, craft · city, signature and badge;
// then their story and their works as margin sections. Everything reads from the start.
export function ArtistPage({ artist }: { artist: ArtistDetail }) {
  const meta = [artist.craft, artist.city].filter(Boolean).join(copy.common.metaSeparator);
  return (
    <>
      <div className="container">
        <Breadcrumb items={[homeCrumb, { label: artist.name }]} />
        <header className={styles.head}>
          <span className={styles.portrait}>
            {artist.photoUrl ? <Image src={artist.photoUrl} alt="" fill priority sizes="(min-width: 900px) 282px, 50vw" /> : <Icon name="user" size={48} />}
          </span>
          <div className={styles.info}>
            <h1>{artist.name}</h1>
            {meta && <p className={styles.meta}><bdi>{meta}</bdi></p>}
            {/* eslint-disable-next-line @next/next/no-img-element -- the artist's drawn signature, any size */}
            {artist.signatureUrl && <img className={styles.signature} src={artist.signatureUrl} alt="" />}
            {artist.verified && <VerifiedBadge />}
          </div>
        </header>
      </div>
      {artist.bio && (
        <Section id="artist-about" title={copy.about.heading(artist.name)}>
          <p className={styles.story}>{artist.bio}</p>
        </Section>
      )}
      <Section id="artist-works" title={copy.common.artist.works(artist.name)}>
        {artist.works.length ? (
          <ResultsGrid works={artist.works} fill />
        ) : (
          <EmptyState text={copy.common.artist.noWorks(artist.name)} actions={<Button variant="text" icon="arrow" href="/shop">{copy.common.artist.browseAll}</Button>} />
        )}
      </Section>
    </>
  );
}
