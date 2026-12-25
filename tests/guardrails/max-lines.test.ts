// @vitest-environment node
import { ESLint } from "eslint";
import { expect, it } from "vitest";

const maxLinesErrors = async (file: string) => {
  const [r] = await new ESLint({ ignore: false }).lintFiles([`tests/guardrails/fixtures/${file}`]);
  return r.messages.filter((m) => m.ruleId === "max-lines");
};

it("rejects a file with 151 lines of code", async () => {
  expect(await maxLinesErrors("too-long.ts")).not.toHaveLength(0);
}, 30_000);

it("accepts 150 lines of code plus blank lines and comments", async () => {
  expect(await maxLinesErrors("ok.ts")).toHaveLength(0);
}, 30_000);
