// @vitest-environment node
import { afterAll, expect, it } from "vitest";
import { sql } from "@/db/client";
import { ensureArtist } from "./artists";
import { changePlan, getOwnPlan, listPlanHistory, subscriptionIncome } from "./plans";

afterAll(() => sql.end());

it("subscription income is each plan span × its monthly fee ÷ 30 per day (F-21.R3)", async () => {
  // Sample data: Narges on Studio from 70 days ago, Pro from 30 days ago.
  const all = await subscriptionIncome(null, "narges");
  expect(all).toBeGreaterThan(Math.round((40 * 490_000 + 30 * 1_490_000) / 30) - 2000);
  expect(all).toBeLessThan(Math.round((40 * 490_000 + 30 * 1_490_000) / 30) + 60_000);
  const week = await subscriptionIncome(7, "narges");
  expect(Math.abs(week - Math.round((7 * 1_490_000) / 30))).toBeLessThan(60_000);
});

it("an artist switches plan; the change is recorded and the same plan again changes nothing (F-17.R1)", async () => {
  const [u] = await sql`insert into users (phone, name) values ('09139990003', 'هنرمند طرح') on conflict (phone) do update set name = excluded.name returning id`;
  await sql`insert into artists (id, user_id, name) values (${u.id}, ${u.id}, 'هنرمند طرح') on conflict do nothing`;
  await sql`insert into plan_changes (artist_id, plan) values (${u.id}, 'studio')`;
  expect(await changePlan(u.id, "pro")).toBe(true);
  expect(await changePlan(u.id, "pro")).toBe(false);
  expect((await listPlanHistory(u.id)).map((p) => p.plan)).toEqual(["pro", "studio"]);
  const [log] = await sql`select kind, action from activity_log where target = ${u.id} order by at desc limit 1`;
  expect(log).toMatchObject({ kind: "plan", action: "pro" });
  await sql`delete from artists where id = ${u.id}`;
  await sql`delete from users where id = ${u.id}`;
});

it("F-17.R14: a new artist has no plan until they choose one — even Studio, the column default, is recorded as their choice", async () => {
  await sql`insert into users (id, phone, name) values ('u-plan-new', '09139990004', 'هنرمند تازه') on conflict do nothing`;
  await ensureArtist({ id: "u-plan-new", name: "هنرمند تازه" });
  expect(await getOwnPlan("u-plan-new")).toBeNull();
  expect(await listPlanHistory("u-plan-new")).toEqual([]);
  expect(await changePlan("u-plan-new", "studio")).toBe(true);
  expect(await getOwnPlan("u-plan-new")).toBe("studio");
  expect((await listPlanHistory("u-plan-new")).map((p) => p.plan)).toEqual(["studio"]);
  expect(await changePlan("u-plan-new", "studio")).toBe(false);
  // Existing artists (sample data, before the plan step) keep their plan.
  expect((await sql`select bool_and(plan_chosen) ok from artists where id <> 'u-plan-new'`)[0].ok).toBe(true);
  await sql`delete from artists where id = 'u-plan-new'`;
  await sql`delete from users where id = 'u-plan-new'`;
});
