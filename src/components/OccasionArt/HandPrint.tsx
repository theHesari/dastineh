import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// The owner's pick «چاپ دستی» (DESIGN-SYSTEM §10; source: ui-kit/js/art.js): 2px ink lines over flat fills in turquoise,
// indigo, clay and cream, the fill layer set 2.5 units off the line like a hand print whose block slipped. Decorative;
// not an accent moment (§1), and kept small next to photos.
export type Drawing = { print: ReactNode; lines: ReactNode };

export function HandPrint({ drawing, className, size }: { drawing: Drawing; className?: string; size?: number }) {
  return (
    <svg
      className={cn("flex-none stroke-ink stroke-2", className)}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="translate(-2.5 2.5)">{drawing.print}</g>
      {drawing.lines}
    </svg>
  );
}

// Fill layer parts: a flat colour, no line.
export const flat = { clay: "fill-clay stroke-none", seal: "fill-seal stroke-none", indigo: "fill-indigo stroke-none", cream: "fill-cream stroke-none" };
