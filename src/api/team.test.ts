// @vitest-environment node
import { afterAll, afterEach, expect, it } from "vitest";
import { sql } from "@/db/client";
import { getArtist, getArtistForUser } from "./artists";
import { listOccasions } from "./taxonomy";
import { isTeam } from "./team";
import { getWork, getWorksByIds, listRecentWorks, searchWorks } from "./works";

afterEach(async () => {
  await sql`update works set hidden_at = null, featured_at = null`;
  await sql`update occasions set active = true`;
  await sql`delete from users where id = 'u-team'`;
});
afterAll(() => sql.end());

it("hidden works disappear from every public read", async () => {
  await sql`update works set hidden_at = now() where id = 'bowl'`;
  expect((await searchWorks({})).works.map((w) => w.id)).not.toContain("bowl");
  expect(await getWork("bowl")).toBeNull();
  expect((await getArtist("maryam"))?.works.map((w) => w.id)).toEqual(["fish-plates"]);
  expect((await listRecentWorks(10)).map((w) => w.id)).not.toContain("bowl");
  expect(await getWorksByIds(["bowl", "candle"])).toHaveLength(1);
});

it("an artist still sees their own hidden work on the dashboard, marked hidden", async () => {
  await sql`insert into users (id, phone, name) values ('u-team', '09140000001', 'تیم')`;
  await sql`update artists set user_id = 'u-team' where id = 'maryam'`;
  await sql`update works set hidden_at = now() where id = 'bowl'`;
  try {
    expect((await getArtistForUser("u-team"))?.works).toEqual([expect.objectContaining({ id: "fish-plates" }), expect.objectContaining({ id: "bowl", hidden: true })]);
  } finally {
    await sql`update artists set user_id = null where id = 'maryam'`;
  }
});

it("featured works lead the recent strip", async () => {
  await sql`update works set featured_at = now() where id = 'bowl'`;
  expect((await listRecentWorks(4))[0].id).toBe("bowl");
});

it("inactive occasions are not listed", async () => {
  await sql`update occasions set active = false where slug = 'gift'`;
  expect((await listOccasions()).map((o) => o.slug)).toEqual(["yalda", "nowruz"]);
});

it("only users with the team role are team", async () => {
  await sql`insert into users (id, phone, name) values ('u-team', '09140000001', 'تیم')`;
  expect(await isTeam("u-team")).toBe(false);
  await sql`update users set role = 'team' where id = 'u-team'`;
  expect(await isTeam("u-team")).toBe(true);
  expect(await isTeam("nobody")).toBe(false);
});
