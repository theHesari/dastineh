// @vitest-environment node
import { afterAll, beforeEach, expect, it } from "vitest";
import { sql } from "@/db/client";
import { REPORT_REASONS, saveReport } from "./reports";

beforeEach(() => sql`delete from reports where work_id = 'cloth'`);
afterAll(() => sql.end());

it("stores one report per work and reporter", async () => {
  expect(await saveReport("cloth", "factory", "r1")).toBe("saved");
  expect(await saveReport("cloth", "resold", "r1")).toBe("saved"); // second tap: still one row
  const [{ n }] = await sql`select count(*)::int n from reports where work_id = 'cloth'`;
  expect(n).toBe(1);
});

it("rejects unknown works and reasons", async () => {
  expect(await saveReport("missing", "factory", "r1")).toBe("invalid");
  expect(await saveReport("cloth", "spam", "r1")).toBe("invalid");
});

it("has the three reasons from the spec", () => {
  expect(REPORT_REASONS).toEqual(["factory", "resold", "misleading"]);
});

it("a hidden work takes no new reports (F-15.R10)", async () => {
  await sql`update works set hidden_at = now() where id = 'cloth'`;
  try {
    expect(await saveReport("cloth", "factory", "r9")).toBe("invalid");
  } finally {
    await sql`update works set hidden_at = null where id = 'cloth'`;
  }
});
