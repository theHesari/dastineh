// @vitest-environment node
import { afterAll, beforeEach, expect, it } from "vitest";
import { sql } from "@/db/client";
import { listHiddenWorks, listOpenReports, resolveReports, setWorkHidden } from "./teamReports";
import { getWork } from "./works";

beforeEach(async () => {
  await sql`delete from reports where work_id = 'candle'`;
  await sql`update works set hidden_at = null where id = 'candle'`;
  await sql`insert into reports (work_id, reason, reporter) values ('candle', 'factory', 'r1'), ('candle', 'resold', 'r2')`;
});
afterAll(async () => {
  await sql`delete from reports where work_id = 'candle'`;
  await sql`update works set hidden_at = null where id = 'candle'`;
  await sql.end();
});

it("lists open reports grouped by work with their reasons", async () => {
  const r = (await listOpenReports()).find((x) => x.workId === "candle");
  expect(r).toMatchObject({ title: "جاشمعی مسی چکش‌کاری‌شده", artistName: "علی رضایی", count: 2 });
  expect(r?.reasons.sort()).toEqual(["factory", "resold"]);
});

it("dismissing closes the reports and keeps the work public", async () => {
  await resolveReports("candle", "dismissed");
  expect((await listOpenReports()).some((x) => x.workId === "candle")).toBe(false);
  expect(await getWork("candle")).not.toBeNull();
});

it("hiding closes the reports and takes the work down; unhiding restores it", async () => {
  await resolveReports("candle", "hidden");
  expect(await getWork("candle")).toBeNull();
  expect((await listHiddenWorks()).map((w) => w.workId)).toContain("candle");
  await setWorkHidden("candle", false);
  expect(await getWork("candle")).not.toBeNull();
});
