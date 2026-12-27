// @vitest-environment node
import { afterAll, beforeEach, expect, it } from "vitest";
import { sql } from "@/db/client";
import { closeWish, listOpenWishes, saveWish, WISHES_PER_DAY } from "./wishes";

beforeEach(() => sql`delete from wishes where requester like 'test-%'`);
afterAll(() => sql.end());

it("stores a request and caps one person at five a day (F-02.R13)", async () => {
  for (let i = 0; i < WISHES_PER_DAY; i++) expect(await saveWish("test-a", { kind: "wish", body: `گلیم ${i}`, phone: null })).toBe("saved");
  expect(await saveWish("test-a", { kind: "wish", body: "گلیم دیگر", phone: null })).toBe("limited");
  expect(await saveWish("test-b", { kind: "question", body: "سرویس مسی", phone: "09123456789" })).toBe("saved");
});

it("closing a request takes it off the team's open list (F-18.R17)", async () => {
  await saveWish("test-c", { kind: "wish", body: "قلمدان", phone: null });
  const wish = (await listOpenWishes()).find((w) => w.body === "قلمدان")!;
  await closeWish(wish.id);
  expect((await listOpenWishes()).some((w) => w.id === wish.id)).toBe(false);
});
