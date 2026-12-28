// @vitest-environment node
import { afterAll, expect, it } from "vitest";
import { sql } from "@/db/client";
import { listCategoryCovers, listMakers, listOccasionCovers } from "./showcase";

afterAll(() => sql.end());

it("makers for heroes and the artist line: verified, photographed, with one sentence of their story", async () => {
  const makers = await listMakers(4);
  expect(makers.length).toBeGreaterThanOrEqual(3);
  expect(new Set(makers.map((m) => m.artist.id)).size).toBe(makers.length);
  for (const { artist, line } of makers) {
    expect(artist.verified).toBe(true);
    expect(artist.photoUrl).toBeTruthy();
    expect(line).toMatch(/[.!?؟]$/);
  }
});

it("every type of work has its count and a cover photo", async () => {
  const covers = await listCategoryCovers();
  expect(covers.map((c) => c.slug)).toEqual(["decor", "jewelry", "kitchen"]);
  expect(covers.reduce((n, c) => n + c.count, 0)).toBe(21);
  expect(covers.every((c) => c.image?.src)).toBe(true);
});

it("occasion tiles carry their counts and no photo (they show the occasion's drawing)", async () => {
  const covers = await listOccasionCovers();
  expect(covers.map((c) => c.slug)).toEqual(["yalda", "nowruz", "gift"]);
  expect(covers.every((c) => c.image === undefined && c.count >= 0)).toBe(true);
});
