"use client";
import { useId, useState } from "react";
import { copy } from "@/copy";
import { Seal } from "../Seal/Seal";
import styles from "./VerifiedBadge.module.css";

type Mode = "explain" | "seal";

// explain: a disclosure with the badge's meaning (product and artist pages).
// seal: cards — the seal mark alone on a white chip, named for screen readers (no button inside a link).
export function VerifiedBadge({ mode = "explain" }: { mode?: Mode }) {
  const [open, setOpen] = useState(false);
  const noteId = useId();
  if (mode === "seal") {
    return (
      <span className={styles.seal} role="img" aria-label={copy.common.badge} title={copy.common.badge}>
        <Seal size={24} />
      </span>
    );
  }
  return (
    <span className={styles.wrap}>
      <button type="button" className={styles.badge} aria-expanded={open} aria-controls={noteId} onClick={() => setOpen(!open)}>
        <Seal size={24} />
        {copy.common.badge}
      </button>
      <span id={noteId} className={styles.note} hidden={!open}>{copy.common.badgeNote}</span>
    </span>
  );
}
