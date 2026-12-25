import Link from "next/link";
import { copy } from "@/copy";
import { formatToman } from "@/lib/money";
import type { Listing } from "@/types/listing";
import { Icon } from "../Icon/Icon";
import { VerifiedBadge } from "../VerifiedBadge/VerifiedBadge";
import styles from "./ProductCard.module.css";

export function ProductCard({ listing, href }: { listing: Listing; href: string }) {
  const { title, price, artist, image, placeholderIcon = "image" } = listing;
  return (
    <Link className={styles.card} href={href}>
      <span className={styles.media}>
        {/* shortcut: plain img until Phase 2 serves real photos, then next/image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {image ? <img src={image.src} alt={image.alt} /> : <Icon name={placeholderIcon} size={64} />}
        {artist.verified && <span className={styles.badge}><VerifiedBadge explain={false} /></span>}
      </span>
      <span className={styles.title}>{title}</span>
      <span className={styles.maker}>
        <span className={styles.who}><bdi>{artist.name}</bdi>{artist.city && <> · <bdi>{artist.city}</bdi></>}</span>
      </span>
      <span className={styles.price}>
        <bdi>{formatToman(price)}</bdi> <small>{copy.common.toman}</small>
      </span>
    </Link>
  );
}
