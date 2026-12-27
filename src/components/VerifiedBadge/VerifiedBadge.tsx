"use client";
import { useId, useState } from "react";
import { copy } from "@/copy";
import { Icon } from "../Icon/Icon";
import styles from "./VerifiedBadge.module.css";

type Mode = "explain" | "inline";

// F-13.R14: a rosette-tick icon, never the logo (the seal is Dastineh's own mark, not the artist's).
// explain: icon and words with a disclosure (product and artist pages). inline: the icon alone after the maker's name
// on cards, named for screen readers (no button inside a link).
export function VerifiedBadge({ mode = "explain" }: { mode?: Mode }) {
  const [open, setOpen] = useState(false);
  const noteId = useId();
  if (mode === "inline") {
    return (
      <span className={styles.inline} role="img" aria-label={copy.common.badge} title={copy.common.badge}>
        <Icon name="verified" size={16} />
      </span>
    );
  }
  return (
    <span className={styles.wrap}>
      <button type="button" className={styles.badge} aria-expanded={open} aria-controls={noteId} onClick={() => setOpen(!open)}>
        <Icon name="verified" />
        {copy.common.badge}
      </button>
      <span id={noteId} className={styles.note} hidden={!open}>{copy.common.badgeNote}</span>
    </span>
  );
}
