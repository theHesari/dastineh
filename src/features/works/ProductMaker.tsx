import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon/Icon";
import { copy } from "@/copy";
import type { Artist } from "@/types/listing";
import styles from "./ProductPage.module.css";

// F-07.R9: who made it — a square portrait in its cream frame, name, craft · city, the first lines of their story.
export function ProductMaker({ artist, bio, href }: { artist: Artist; bio: string | null; href: string }) {
  const meta = [artist.craft, artist.city].filter(Boolean).join(copy.common.metaSeparator);
  return (
    <div className={styles.maker}>
      <Link href={href} className={styles.portrait} tabIndex={-1} aria-hidden="true">
        {artist.photoUrl ? <Image src={artist.photoUrl} alt="" fill sizes="96px" /> : <Icon name="user" size={32} />}
      </Link>
      <div className={styles.makerText}>
        <Link href={href} className={styles.makerName}>{artist.name}</Link>
        {meta && <span className="caption"><bdi>{meta}</bdi></span>}
        {/* eslint-disable-next-line @next/next/no-img-element -- the artist's drawn signature, any size */}
        {artist.signatureUrl && <img className={styles.signature} src={artist.signatureUrl} alt="" />}
        {bio && <p className={styles.story}>{bio.split("\n")[0]}</p>}
        <Link href={href} className={styles.more}>{copy.about.readMore(artist.name)}<Icon name="arrow" size={20} /></Link>
      </div>
    </div>
  );
}
