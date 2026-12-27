// @vitest-environment node
import { afterAll, beforeAll, expect, it, vi } from "vitest";
import { ensureArtist } from "@/api/artists";
import { getOwnPlan, listPlanHistory } from "@/api/plans";
import { sql } from "@/db/client";

const who = vi.hoisted(() => ({ id: "u-step" }));
vi.mock("@/features/auth/session", () => ({ requireUser: async () => ({ id: who.id, name: "x", phone: "x" }) }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/navigation", () => ({ redirect: (to: string) => { throw new Error(`REDIRECT ${to}`); } }));
const { choosePlanFirst } = await import("./actions");

const form = (plan?: string) => { const f = new FormData(); if (plan) f.set("plan", plan); return f; };

beforeAll(async () => {
  await sql`insert into users (id, phone, name) values ('u-step', '09130008881', 'گام'), ('u-step-buyer', '09130008882', 'خریدار') on conflict do nothing`;
  await ensureArtist({ id: "u-step", name: "گام" });
});
afterAll(async () => {
  await sql`delete from artists where id = 'u-step'`;
  await sql`delete from users where id in ('u-step', 'u-step-buyer')`;
  await sql.end();
});

it("F-17.R14: the plan step requires a choice — nothing or junk is refused and nothing is recorded", async () => {
  expect(await choosePlanFirst({}, form())).toEqual({ error: "required" });
  expect(await choosePlanFirst({}, form("free"))).toEqual({ error: "required" });
  expect(await getOwnPlan("u-step")).toBeNull();
});

it("F-17.R14: a choice is recorded once; sent again, the step changes nothing (switching is «طرح من»)", async () => {
  expect(await choosePlanFirst({}, form("pro"))).toEqual({ saved: "pro" });
  expect(await getOwnPlan("u-step")).toBe("pro");
  expect((await listPlanHistory("u-step")).map((p) => p.plan)).toEqual(["pro"]);
  expect(await choosePlanFirst({}, form("studio"))).toEqual({ saved: "pro" });
  expect((await listPlanHistory("u-step")).map((p) => p.plan)).toEqual(["pro"]);
});

it("F-17.R14: someone without an artist profile is sent to the story step first", async () => {
  who.id = "u-step-buyer";
  await expect(choosePlanFirst({}, form("pro"))).rejects.toThrow("REDIRECT /dashboard/about");
});
