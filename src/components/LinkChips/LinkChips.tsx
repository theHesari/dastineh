import Link from "next/link";
import { Icon } from "../Icon/Icon";
import styles from "../ChipGroup/ChipGroup.module.css";

export type LinkChip = { name: string; href: string; current?: boolean };

// Chips that navigate (server-rendered); the selected one carries aria-current and a check icon (never colour alone).
// compact: label read by screen readers only and smaller chips, so several groups share one row.
export function LinkChips({ label, id, chips, compact }: { label: string; id: string; chips: LinkChip[]; compact?: boolean }) {
  return (
    <div role="group" aria-labelledby={id} className={compact ? styles.compactGroup : styles.group}>
      <span id={id} className={compact ? "visually-hidden" : styles.label}>{label}</span>
      <div className={styles.chips}>
        {chips.map((c) => (
          <Link key={c.href + c.name} className={styles.chip} href={c.href} aria-current={c.current ? "true" : undefined}>{c.current && <Icon name="check" size={16} />}{c.name}</Link>
        ))}
      </div>
    </div>
  );
}
