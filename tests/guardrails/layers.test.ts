// @vitest-environment node
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

// TECHNICAL-SPEC §8.3: components depend only on tokens, copy, types, lib and other components.
const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));

it("components never import features, api or db", () => {
  const offenders = files("src/components")
    .filter((f) => /\.tsx?$/.test(f) && /from "@\/(features|api|db)\//.test(readFileSync(f, "utf8")));
  expect(offenders).toEqual([]);
});
