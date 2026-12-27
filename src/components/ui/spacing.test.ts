import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

// DESIGN-SYSTEM §3: space is 4 · 8 · 16 · 24 · 32 · 64 · 96 — Tailwind steps 1 2 4 6 8 16 24 (and 0, px for hairlines).
// Tailwind keeps its 4px step for sizes (h-12 = 48px), so this check holds padding, margin, gap and space-* to the scale.
const allowed = new Set(["0", "px", "1", "2", "4", "6", "8", "16", "24"]);
const spacing = /(?<![\w-])-?(?:p|px|py|ps|pe|pt|pb|m|mx|my|ms|me|mt|mb|gap|gap-x|gap-y|space-x|space-y)-([\d.]+|px)(?![\w.])/g;

it("src/components/ui uses only the space scale", () => {
  const dir = join(process.cwd(), "src/components/ui");
  const off: string[] = [];
  for (const f of readdirSync(dir).filter((f) => /\.tsx?$/.test(f) && !f.includes(".test."))) {
    for (const [cls, step] of readFileSync(join(dir, f), "utf8").matchAll(spacing)) if (!allowed.has(step)) off.push(`${f}: ${cls}`);
  }
  expect(off).toEqual([]);
});
