"use client";
import { useId, useState } from "react";
import { copy } from "@/copy";
import { Seal } from "../Seal/Seal";
import styles from "./VerifiedBadge.module.css";

// `explain` adds a disclosure with the badge's meaning; cards use the plain badge (no button inside a link).
export function VerifiedBadge({ explain = true }: { explain?: boolean }) {
  const [open, setOpen] = useState(false);
  const noteId = useId();
  const label = (
    <>
      <Seal size={16} />
      {copy.common.badge}
    </>
  );
  if (!explain) return <span className={styles.badge}>{label}</span>;
  return (
    <span className={styles.wrap}>
      <button type="button" className={styles.badge} aria-expanded={open} aria-controls={noteId} onClick={() => setOpen(!open)}>
        {label}
      </button>
      <span id={noteId} className={styles.note} hidden={!open}>{copy.common.badgeNote}</span>
    </span>
  );
}
