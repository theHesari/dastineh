// @vitest-environment node
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

// TECHNICAL-SPEC §8.1: user-facing Persian lives only in src/copy (fixtures are sample data).
const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));

it("has no Persian text in UI files (.tsx) outside src/copy", () => {
  const offenders = files("src")
    .filter((f) => /\.tsx$/.test(f) && !/\.test\.tsx$/.test(f) && !/^src\/(copy|fixtures)\//.test(f))
    .filter((f) => /[؀-ۿ]/.test(readFileSync(f, "utf8").replace(/\/\/.*|\/\*[\s\S]*?\*\//g, "")));
  expect(offenders).toEqual([]);
});
