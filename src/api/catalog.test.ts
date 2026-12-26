// @vitest-environment node
import { afterAll, describe, expect, it } from "vitest";
import { sql } from "@/db/client";
import { normalizeFa } from "@/lib/normalize";
import { getArtist } from "./artists";
import { listCategories, listOccasions } from "./taxonomy";
import { getWork, listRecentWorks, searchWorks } from "./works";

afterAll(() => sql.end());
const ids = (r: { works: { id: string }[] }) => r.works.map((w) => w.id).sort();

describe("normalizeFa", () => {
  it("treats Arabic letters, ZWNJ and spacing alike", () => {
    expect(normalizeFa("كاسه‌ي")).toBe(normalizeFa("کاسه ی"));
  });
});

describe("searchWorks", () => {
  it("finds by text written with Arabic letters", async () => {
    expect(ids(await searchWorks({ q: "كاسه" }))).toEqual(["bowl", "wood-bowls"]);
  });
  it("finds compounds typed without the half-space", async () => {
    expect(ids(await searchWorks({ q: "سوزندوزی" }))).toEqual(["cloth"]);
    expect(ids(await searchWorks({ q: "دستساز" }))).toEqual(["earring"]);
  });
  it("filters by occasion, category and price", async () => {
    expect(ids(await searchWorks({ occasion: "yalda" }))).toEqual(["agate-earring", "blanket", "bowl", "candle", "cloth", "jug", "kilim", "teapot", "wood-bowls"]);
    expect(ids(await searchWorks({ category: "jewelry" }))).toEqual(["agate-earring", "beads", "earring", "necklace"]);
    expect(ids(await searchWorks({ category: "jewelry", minPrice: 1000000, maxPrice: 2000000 }))).toEqual(["beads", "earring"]);
  });
  it("returns newest first with page counts", async () => {
    const r = await searchWorks({});
    expect(r.works[0].id).toBe("wood-bowls");
    expect(r).toMatchObject({ total: 21, page: 1, pages: 1 });
  });
  it("stays valid past the last page and for unknown filters", async () => {
    expect(await searchWorks({ page: 99 })).toMatchObject({ total: 21, page: 1, pages: 1 });
    expect((await searchWorks({ page: 99 })).works).toHaveLength(21);
    expect((await searchWorks({ page: 1e20 })).page).toBe(1);
    expect((await searchWorks({ occasion: "unknown" })).works).toEqual([]);
  });
});

describe("details", () => {
  it("loads a work with artist, category and occasions", async () => {
    const w = await getWork("bowl");
    expect(w).toMatchObject({ title: "کاسه‌ی سفالی لعاب‌دار", price: 480000, artist: { id: "maryam", verified: true } });
    expect(w?.occasions.map((o) => o.slug).sort()).toEqual(["gift", "yalda"]);
    expect(await getWork("missing")).toBeNull();
  });
  it("loads an artist with their works", async () => {
    expect((await getArtist("ali"))?.works.map((w) => w.id)).toEqual(["coffee-pot", "copper-vase", "teapot", "candle"]);
    expect((await getArtist("maryam"))?.photoUrl).toBe("/samples/artists/artist-potter2.webp");
    expect(await getArtist("missing")).toBeNull();
  });
  it("lists recent works and taxonomy", async () => {
    expect((await listRecentWorks(2)).map((w) => w.id)).toEqual(["wood-bowls", "spoon"]);
    expect((await listOccasions()).map((o) => o.slug)).toEqual(["yalda", "nowruz", "gift"]);
    expect(await listCategories()).toHaveLength(3);
  });
});
