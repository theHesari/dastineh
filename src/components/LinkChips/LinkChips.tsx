import Link from "next/link";
import styles from "../ChipGroup/ChipGroup.module.css";

export type LinkChip = { name: string; href: string; current?: boolean };

// Chips that navigate (server-rendered); the selected one carries aria-current.
// compact: label read by screen readers only and smaller chips, so several groups share one row.
export function LinkChips({ label, id, chips, compact }: { label: string; id: string; chips: LinkChip[]; compact?: boolean }) {
  return (
    <div role="group" aria-labelledby={id} className={compact ? styles.compactGroup : styles.group}>
      <span id={id} className={compact ? "visually-hidden" : styles.label}>{label}</span>
      <div className={styles.chips}>
        {chips.map((c) => (
          <Link key={c.href + c.name} className={styles.chip} href={c.href} aria-current={c.current ? "true" : undefined}>{c.name}</Link>
        ))}
      </div>
    </div>
  );
}
