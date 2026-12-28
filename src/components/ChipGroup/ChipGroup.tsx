"use client";
import { useId } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "../Icon/Icon";
import { chipStyles as s } from "./chip-styles";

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
    <div role="group" aria-labelledby={labelId} className={s.group}>
      <span id={labelId} className={s.label}>{label}</span>
      <div className={s.chips}>
      {items.map((item) =>
        <button key={item} type="button" className={cn(s.chip, surface === "sand" && s.sand)} aria-pressed={selected.includes(item)} onClick={() => onToggle?.(item)}>
          {selected.includes(item) && <Icon name="check" size={16} />}{item}
        </button>
      )}
      </div>
    </div>
  );
}
