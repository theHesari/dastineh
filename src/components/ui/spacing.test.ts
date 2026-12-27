import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

// DESIGN-SYSTEM §3: space is 4 · 8 · 16 · 24 · 32 · 64 · 96 — Tailwind steps 1 2 4 6 8 16 24 (and 0, px for hairlines).
// Tailwind keeps its 4px step for sizes (h-12 = 48px), so this check holds padding, margin, gap and space-* to the scale,
// in the shadcn parts (ui/) and every shared component built on them.
const allowed = new Set(["0", "px", "1", "2", "4", "6", "8", "16", "24"]);
const spacing = /(?<![\w-])-?(?:p|px|py|ps|pe|pt|pb|m|mx|my|ms|me|mt|mb|gap|gap-x|gap-y|space-x|space-y)-([\d.]+|px)(?![\w.])/g;

it("src/components uses only the space scale", () => {
  const root = join(process.cwd(), "src/components");
  const files = readdirSync(root, { recursive: true, encoding: "utf8" }).filter((f) => /\.tsx?$/.test(f) && !f.includes(".test."));
  const off: string[] = [];
  for (const f of files) {
    for (const [cls, step] of readFileSync(join(root, f), "utf8").matchAll(spacing)) if (!allowed.has(step)) off.push(`${f}: ${cls}`);
  }
  expect(files.length).toBeGreaterThan(40);
  expect(off).toEqual([]);
});
