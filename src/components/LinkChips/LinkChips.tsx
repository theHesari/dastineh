import Link from "next/link";
import styles from "../ChipGroup/ChipGroup.module.css";

export type LinkChip = { name: string; href: string; current?: boolean };

// Chips that navigate (server-rendered); the selected one carries aria-current.
export function LinkChips({ label, id, chips }: { label: string; id: string; chips: LinkChip[] }) {
  return (
    <div role="group" aria-labelledby={id} className={styles.group}>
      <span id={id} className={styles.label}>{label}</span>
      <div className={styles.chips}>
        {chips.map((c) => (
          <Link key={c.href + c.name} className={styles.chip} href={c.href} aria-current={c.current ? "true" : undefined}>{c.name}</Link>
        ))}
      </div>
    </div>
  );
}
