"use client";
import styles from "./ChipGroup.module.css";

type Props = {
  label: string;
  items: readonly string[];
  selected?: readonly string[];
  onToggle?: (item: string) => void;
  surface?: "paper" | "sand";
};

export function ChipGroup({ label, items, selected = [], onToggle, surface = "paper" }: Props) {
  return (
    <div role="group" aria-label={label} className={`${styles.chips} ${styles[surface]}`}>
      {items.map((item) => (
        <button key={item} type="button" className={styles.chip} aria-pressed={selected.includes(item)} onClick={() => onToggle?.(item)}>
          {item}
        </button>
      ))}
    </div>
  );
}
