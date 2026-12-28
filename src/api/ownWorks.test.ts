// @vitest-environment node
import { afterAll, beforeAll, expect, it } from "vitest";
import { sql } from "@/db/client";
import { ensureArtist } from "./artists";
import { getOwnWork, removeWork, updateWork } from "./ownWorks";
import { setWorkHidden } from "./teamReports";
import { createWork, getWork, searchWorks } from "./works";

const base = { title: "کاسه‌ی مالک", price: 300000, category: "kitchen", description: null, materials: null, dimensions: null, stock: 2, occasions: ["gift"], alt: null };
let mine = "";
let theirs = "";

beforeAll(async () => {
  await sql`insert into users (id, phone, name) values ('u-own-a', '09130005551', 'مالک'), ('u-own-b', '09130005552', 'دیگری') on conflict do nothing`;
  mine = await createWork(await ensureArtist({ id: "u-own-a", name: "مالک" }), base, "/media/a.webp");
  theirs = await createWork(await ensureArtist({ id: "u-own-b", name: "دیگری" }), { ...base, title: "کاسه‌ی دیگری" }, "/media/b.webp");
});
afterAll(async () => {
  await sql`delete from orders where user_id in ('u-own-a', 'u-own-b')`;
  await sql`delete from works where artist_id in ('u-own-a', 'u-own-b')`;
  await sql`delete from artists where id in ('u-own-a', 'u-own-b')`;
  await sql`delete from users where id in ('u-own-a', 'u-own-b')`;
  await sql.end();
});

it("F-12.R24: an artist reads and edits only their own work; another artist's id reads as not found", async () => {
  expect(await getOwnWork("u-own-a", mine)).toMatchObject({ title: "کاسه‌ی مالک", category: "kitchen", stock: 2, occasions: ["gift"], imageUrl: "/media/a.webp" });
  expect(await getOwnWork("u-own-a", theirs)).toBeNull();
  expect(await updateWork("u-own-a", theirs, { ...base, title: "ربوده" }, "/media/x.webp")).toBe(false);
  expect((await getWork(theirs))?.title).toBe("کاسه‌ی دیگری");
  expect(await updateWork("u-own-a", mine, { ...base, title: "کاسه‌ی فیروزه‌ای", price: 450000, occasions: [] }, "/media/a.webp")).toBe(true);
  expect(await getWork(mine)).toMatchObject({ title: "کاسه‌ی فیروزه‌ای", price: 450000, occasions: [] });
  expect((await searchWorks({ q: "فیروزه‌ای مالک" })).works.map((w) => w.id)).toContain(mine);
});

it("F-12.R24: removing keeps the work's order lines; buyers, search and the team can no longer bring it back", async () => {
  const [o] = await sql`insert into orders ${sql({ user_id: "u-own-b", recipient: "دیگری", phone: "09130005552", province: "تهران", city: "تهران", street: "خیابان", postal_code: "1234567890", total: 450000 })} returning id`;
  await sql`insert into order_items ${sql({ order_id: o.id, work_id: mine, artist_id: "u-own-a", title: "کاسه‌ی فیروزه‌ای", price: 450000, qty: 1, commission_pct: 10 })}`;
  expect(await removeWork("u-own-b", mine)).toBe(false); // not theirs
  expect(await removeWork("u-own-a", mine)).toBe(true);
  const lines = await sql`select work_id, title, price from order_items where order_id = ${o.id}`;
  expect([...lines]).toEqual([{ work_id: mine, title: "کاسه‌ی فیروزه‌ای", price: 450000 }]);
  expect(await getWork(mine)).toBeNull();
  expect(await getOwnWork("u-own-a", mine)).toBeNull();
  expect((await searchWorks({ q: "فیروزه‌ای مالک" })).works).toHaveLength(0);
  await setWorkHidden(mine, false);
  expect(await getWork(mine)).toBeNull();
  expect(await removeWork("u-own-a", mine)).toBe(false); // already gone
});
