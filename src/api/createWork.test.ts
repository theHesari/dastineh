// @vitest-environment node
import { afterAll, expect, it } from "vitest";
import { sql } from "@/db/client";
import { ensureArtist, getArtist } from "./artists";
import { createWork, searchWorks } from "./works";

afterAll(async () => {
  await sql`delete from works where artist_id = 'u-create'`;
  await sql`delete from artists where id = 'u-create'`;
  await sql`delete from users where id = 'u-create'`;
  await sql.end();
});

it("F-11.UC2: a published work appears in search and on the artist page", async () => {
  await sql`insert into users (id, phone, name) values ('u-create', '09130009999', 'نرگس') on conflict do nothing`;
  const artistId = await ensureArtist({ id: "u-create", name: "نرگس" });
  const id = await createWork(artistId, {
    title: "گلدان سفالی دست‌ساز", price: 650000, category: "decor", description: null, materials: "سفال",
    dimensions: null, stock: 2, occasions: ["gift"], alt: null,
  }, "/media/x.webp");
  expect((await searchWorks({ q: "گلدان" })).works.map((w) => w.id)).toContain(id);
  expect((await searchWorks({ occasion: "gift" })).works.map((w) => w.id)).toContain(id);
  const artist = await getArtist(artistId);
  expect(artist?.works[0]).toMatchObject({ id, image: { src: "/media/x.webp", alt: "گلدان سفالی دست‌ساز" } });
});
