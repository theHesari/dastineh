// @vitest-environment node
import { afterAll, expect, it } from "vitest";
import { sql } from "@/db/client";
import { getFeaturedMaker, listCategoryCovers, listShowcase } from "./showcase";

afterAll(() => sql.end());

it("the hero shelf shows photographed works by different artists", async () => {
  const works = await listShowcase(5);
  expect(works).toHaveLength(5);
  expect(new Set(works.map((w) => w.artist.id)).size).toBe(5);
  expect(works.every((w) => w.image)).toBe(true);
});

it("every type of work has its count and a cover photo", async () => {
  const covers = await listCategoryCovers();
  expect(covers.map((c) => c.slug)).toEqual(["decor", "jewelry", "kitchen"]);
  expect(covers.reduce((n, c) => n + c.count, 0)).toBe(21);
  expect(covers.every((c) => c.image?.src)).toBe(true);
});

it("the featured maker is verified, has a story and a photo, and brings three works", async () => {
  const maker = (await getFeaturedMaker(3))!;
  expect(maker.verified).toBe(true);
  expect(maker.bio).toBeTruthy();
  expect(maker.photoUrl).toBeTruthy();
  expect(maker.works).toHaveLength(3);
  expect(maker.works.every((w) => w.artist.id === maker.id)).toBe(true);
});
