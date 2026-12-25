"use client";
import Link from "next/link";
import { useId } from "react";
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
  const labelId = useId();
  return (
    <div role="group" aria-labelledby={labelId} className={`${styles.group} ${surface === "sand" ? styles.sand : ""}`}>
      <span id={labelId} className={styles.label}>{label}</span>
      <div className={styles.chips}>
      {items.map((item) =>
        searchPath ? (
          <Link key={item} className={styles.chip} href={`${searchPath}?q=${encodeURIComponent(item)}`}>{item}</Link>
        ) : (
        <button key={item} type="button" className={styles.chip} aria-pressed={selected.includes(item)} onClick={() => onToggle?.(item)}>
          {item}
        </button>
        ),
      )}
      </div>
    </div>
  );
}
