// @vitest-environment node
import { afterAll, expect, it } from "vitest";
import { sql } from "@/db/client";
import { ensureArtist, getArtist } from "./artists";
import { saveName, setArtistPhoto } from "./profile";
import { createWork, searchWorks } from "./works";

afterAll(async () => {
  await sql`delete from works where artist_id = 'u-name'`;
  await sql`delete from artists where id = 'u-name'`;
  await sql`delete from users where id in ('u-name', 'u-name-buyer')`;
  await sql.end();
});

it("F-12.R23: a new name changes users.name, artists.name and the works' search text together", async () => {
  await sql`insert into users (id, phone, name) values ('u-name', '09130006661', 'نام قدیم') on conflict do nothing`;
  const id = await createWork(await ensureArtist({ id: "u-name", name: "نام قدیم" }), {
    title: "سبد حصیری", price: 200000, category: "decor", description: null, materials: null, dimensions: null, stock: 1, occasions: [], alt: null,
  }, "/media/n.webp");
  expect(await saveName("u-name", "شیرین کاظمی")).toBe(true);
  const [u] = await sql`select u.name uname, a.name aname from users u join artists a on a.user_id = u.id where u.id = 'u-name'`;
  expect(u).toEqual({ uname: "شیرین کاظمی", aname: "شیرین کاظمی" });
  expect((await searchWorks({ q: "شیرین کاظمی" })).works.map((w) => w.id)).toContain(id);
  expect((await searchWorks({ q: "نام قدیم" })).works.map((w) => w.id)).not.toContain(id);
  expect(await setArtistPhoto("u-name", "/media/p.webp")).toBe(true);
  expect((await getArtist("u-name"))?.photoUrl).toBe("/media/p.webp");
  expect(await setArtistPhoto("u-name", null)).toBe(true);
});

it("F-12.R23: a buyer's rename touches only their user row; an unknown user changes nothing", async () => {
  await sql`insert into users (id, phone, name) values ('u-name-buyer', '09130006662', 'علی') on conflict do nothing`;
  expect(await saveName("u-name-buyer", "علی رضایی")).toBe(true);
  expect((await sql`select name from users where id = 'u-name-buyer'`)[0].name).toBe("علی رضایی");
  expect(await saveName("u-nobody", "کسی")).toBe(false);
  expect(await setArtistPhoto("u-name-buyer", "/media/p.webp")).toBe(false);
});
