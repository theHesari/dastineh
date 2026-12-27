// @vitest-environment node
import { afterAll, expect, it } from "vitest";
import { sql } from "@/db/client";
import { getOverview, listActivity, listWeeks } from "./adminOverview";

afterAll(() => sql.end());

it("sums only paid, unreturned orders and takes each line's commission (F-21.R3)", async () => {
  const all = await getOverview(null);
  const [{ sales }] = await sql`select coalesce(sum(total), 0)::bigint sales from orders where status in ('paid', 'shipped', 'delivered')`;
  expect(all.sales).toBe(Number(sales));
  expect(all.commission).toBeGreaterThan(0);
  expect(all.commission).toBeLessThan(all.sales * 0.11);
  expect(all.subscription).toBeGreaterThan(0);
  expect(all.income).toBe(all.commission + all.subscription); // F-21.R3: commission + subscription fees
  const week = await getOverview(7);
  expect(week.orders).toBeLessThanOrEqual(all.orders);
  expect(all.todo.messages).toBeGreaterThanOrEqual(0);
});

it("gives eight weeks oldest first and the latest activity newest first (F-21.R5–R6)", async () => {
  const weeks = await listWeeks();
  expect(weeks).toHaveLength(8);
  expect(+weeks[0].start).toBeLessThan(+weeks[7].start);
  const activity = await listActivity(5);
  expect(activity).toHaveLength(5);
  expect(+activity[0].at).toBeGreaterThanOrEqual(+activity[4].at);
});
