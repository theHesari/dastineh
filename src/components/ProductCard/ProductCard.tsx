import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { copy } from "@/copy";
import { formatToman } from "@/lib/money";
import type { Listing } from "@/types/listing";
import { Icon, toIconName } from "../Icon/Icon";
import { VerifiedBadge } from "../VerifiedBadge/VerifiedBadge";
import styles from "./ProductCard.module.css";

// DESIGN-SYSTEM §6 product card. morph: the photo grows into the product page (Brand §10). Only one card per work on a page may set it.
export function ProductCard({ listing, href, morph = false }: { listing: Listing; href: string; morph?: boolean }) {
  const { id, title, price, artist, image, placeholderIcon = "image" } = listing;
  return (
    <Link className={styles.card} href={href} transitionTypes={morph ? ["open-work"] : undefined}>
      <span className={styles.media}>
        {image && morph ? (
          <ViewTransition name={`work-${id}`} share="morph" default="none"><Image src={image.src} alt={image.alt} fill sizes="(min-width: 1200px) 282px, (min-width: 900px) 33vw, 50vw" /></ViewTransition>
        ) : image ? <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1200px) 282px, (min-width: 900px) 33vw, 50vw" /> : <Icon name={toIconName(placeholderIcon)} size={64} />}
      </span>
      <span className={styles.body}>
        <span className={styles.title}>{title}</span>
        <span className={styles.maker}>
          <span className={styles.who}><bdi>{artist.name}</bdi>{artist.verified && <VerifiedBadge mode="inline" />}{artist.city && <>{copy.common.metaSeparator}<bdi>{artist.city}</bdi></>}</span>
        </span>
        <span className={styles.price}>
          <bdi>{formatToman(price)}</bdi><small>{copy.common.toman}</small>
        </span>
      </span>
    </Link>
  );
}
