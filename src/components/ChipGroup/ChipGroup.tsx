"use client";
import styles from "./ChipGroup.module.css";

type Props = {
  label: string;
  items: readonly string[];
  selected?: readonly string[];
  onToggle?: (item: string) => void;
  surface?: "paper" | "sand";
  // When set, chips are links to `${searchPath}?q=<item>` instead of toggles (works from server components).
  searchPath?: string;
};

export function ChipGroup({ label, items, selected = [], onToggle, surface = "paper", searchPath }: Props) {
  return (
    <div role="group" aria-label={label} className={`${styles.chips} ${surface === "sand" ? styles.sand : ""}`}>
      {items.map((item) =>
        searchPath ? (
          <a key={item} className={styles.chip} href={`${searchPath}?q=${encodeURIComponent(item)}`}>{item}</a>
        ) : (
        <button key={item} type="button" className={styles.chip} aria-pressed={selected.includes(item)} onClick={() => onToggle?.(item)}>
          {item}
        </button>
        ),
      )}
    </div>
  );
}
