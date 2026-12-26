// @vitest-environment node
import { afterAll, expect, it } from "vitest";
import { testDb } from "./testDb";

const sql = testDb();
afterAll(() => sql.end());

it("seeds the catalog", async () => {
  const [{ works, occasions, categories }] = await sql`
    select (select count(*)::int from works) works,
           (select count(*)::int from occasions) occasions,
           (select count(*)::int from categories) categories`;
  expect({ works, occasions, categories }).toEqual({ works: 21, occasions: 3, categories: 3 });
});

it("rejects a price of zero", async () => {
  await expect(
    sql.begin(async (tx) => {
      await tx`update works set price = 0 where id = 'bowl'`;
    }),
  ).rejects.toThrow(/price/);
});
