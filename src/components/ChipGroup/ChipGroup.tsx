"use client";
import { Icon } from "../Icon/Icon";
import { useId } from "react";
import styles from "./ChipGroup.module.css";

type Props = {
  label: string;
  items: readonly string[];
  selected?: readonly string[];
  onToggle?: (item: string) => void;
  surface?: "paper" | "sand";
};

export function ChipGroup({ label, items, selected = [], onToggle, surface = "paper" }: Props) {
  const labelId = useId();
  return (
    <div role="group" aria-labelledby={labelId} className={`${styles.group} ${surface === "sand" ? styles.sand : ""}`}>
      <span id={labelId} className={styles.label}>{label}</span>
      <div className={styles.chips}>
      {items.map((item) =>
        <button key={item} type="button" className={styles.chip} aria-pressed={selected.includes(item)} onClick={() => onToggle?.(item)}>
          {selected.includes(item) && <Icon name="check" size={16} />}{item}
        </button>
      )}
      </div>
    </div>
  );
}
