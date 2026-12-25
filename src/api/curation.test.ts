// @vitest-environment node
import { afterAll, afterEach, expect, it } from "vitest";
import { sql } from "@/db/client";
import { listAllOccasions, listCurationWorks, moveOccasion, renameOccasion, setFeatured, setOccasionActive } from "./curation";
import { listOccasions } from "./taxonomy";

afterEach(async () => {
  await sql`update occasions set name = 'یلدا', position = 0, active = true where slug = 'yalda'`;
  await sql`update occasions set position = 1, active = true where slug = 'nowruz'`;
  await sql`update occasions set position = 2, active = true where slug = 'gift'`;
  await sql`update works set featured_at = null`;
});
afterAll(() => sql.end());

it("renames and switches occasions off without deleting them", async () => {
  await renameOccasion("yalda", "  شب یلدا ");
  await setOccasionActive("gift", false);
  await renameOccasion("gift", "هدیه"); // renaming never switches it back on
  expect((await listOccasions()).map((o) => o.name)).toEqual(["شب یلدا", "نوروز"]);
  expect((await listAllOccasions()).find((o) => o.slug === "gift")).toMatchObject({ active: false });
});

it("ignores an empty name", async () => {
  await renameOccasion("yalda", "   ");
  expect((await listOccasions())[0].name).toBe("یلدا");
});

it("moves an occasion up and down", async () => {
  await moveOccasion("gift", "up");
  expect((await listOccasions()).map((o) => o.slug)).toEqual(["yalda", "gift", "nowruz"]);
  await moveOccasion("yalda", "up"); // already first: no change
  expect((await listOccasions())[0].slug).toBe("yalda");
});

it("parallel reorders never deadlock", async () => {
  await Promise.all(Array.from({ length: 6 }, (_, i) => moveOccasion(i % 2 ? "gift" : "nowruz", i % 2 ? "up" : "down")));
  expect((await listOccasions()).map((o) => o.slug).sort()).toEqual(["gift", "nowruz", "yalda"]);
});

it("the add-work form can still use switched-off occasions", async () => {
  await setOccasionActive("nowruz", false);
  expect((await listOccasions({ includeInactive: true })).map((o) => o.slug)).toContain("nowruz");
});

it("features and unfeatures works", async () => {
  await setFeatured("cloth", true);
  expect((await listCurationWorks()).find((w) => w.workId === "cloth")).toMatchObject({ featured: true });
  await setFeatured("cloth", false);
  expect((await listCurationWorks()).find((w) => w.workId === "cloth")).toMatchObject({ featured: false });
});
