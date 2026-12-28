import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// The owner's pick «دو رنگِ هر سمت» (DESIGN-SYSTEM §10; source: ui-kit/js/art.js): 2.25px ink lines over flat fills in
// the side's two colours — turquoise and its tint for buyers, indigo and its tint for artists — set exactly under the
// lines. Decorative; it counts as one of the screen's accent moments (§1).
export type Drawing = { fills: ReactNode; lines: ReactNode };

export function TwoTone({ drawing, className, size }: { drawing: Drawing; className?: string; size?: number }) {
  return (
    <svg
      className={cn("flex-none stroke-ink stroke-[2.25]", className)}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {drawing.fills}
      {drawing.lines}
    </svg>
  );
}

// Fill layer parts: a flat colour, no line.
export const flat = {
  seal: "fill-seal stroke-none",
  sealTint: "fill-seal-tint stroke-none",
  indigo: "fill-indigo stroke-none",
  indigoTint: "fill-indigo-tint stroke-none",
};
