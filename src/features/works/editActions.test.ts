// @vitest-environment node
import { afterAll, beforeAll, beforeEach, expect, it, vi } from "vitest";
import { ensureArtist } from "@/api/artists";
import { createWork, getWork } from "@/api/works";
import { sql } from "@/db/client";

// The session is the only source of "who": tests sign in by setting `who`.
const who = vi.hoisted(() => ({ id: "" }));
vi.mock("@/features/auth/session", () => ({ requireUser: async () => ({ id: who.id, name: "x", phone: "x" }) }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("NEXT_NOT_FOUND"); }, redirect: (to: string) => { throw new Error(`REDIRECT ${to}`); } }));
const { deleteWork, saveWork } = await import("./editActions");

const work = { title: "کوزه‌ی آزمون", price: 200000, category: "kitchen", description: null, materials: null, dimensions: null, stock: 1, occasions: [], alt: null };
const form = (o: Record<string, string>) => { const f = new FormData(); for (const [k, v] of Object.entries(o)) f.set(k, v); return f; };
let id = "";

beforeAll(async () => {
  await sql`insert into users (id, phone, name) values ('u-act-a', '09130007771', 'الف'), ('u-act-b', '09130007772', 'ب') on conflict do nothing`;
  await ensureArtist({ id: "u-act-b", name: "ب" });
  id = await createWork(await ensureArtist({ id: "u-act-a", name: "الف" }), work, "/media/keep.webp");
});
beforeEach(() => { who.id = "u-act-a"; });
afterAll(async () => {
  await sql`delete from works where artist_id in ('u-act-a', 'u-act-b')`;
  await sql`delete from artists where id in ('u-act-a', 'u-act-b')`;
  await sql`delete from users where id in ('u-act-a', 'u-act-b')`;
  await sql.end();
});

it("F-12.R24 saveWork: the owner's edit is saved and the photo kept when no new one is given", async () => {
  expect(await saveWork(id, {}, form({ title: "کوزه‌ی تازه", price: "۲۵۰٬۰۰۰", category: "kitchen", stock: "4" }))).toEqual({ saved: true });
  expect(await getWork(id)).toMatchObject({ title: "کوزه‌ی تازه", price: 250000, stock: 4, image: { src: "/media/keep.webp" } });
});

it("F-12.R24 saveWork: invalid fields come back with the entered values; nothing is saved", async () => {
  const r = await saveWork(id, {}, form({ title: " ", price: "abc", category: "kitchen" }));
  expect(r.errors).toMatchObject({ title: "required", price: "invalid" });
  expect(r.values?.price).toBe("abc");
  expect((await getWork(id))?.title).toBe("کوزه‌ی تازه");
});

it("F-12.R24: another artist (from the session) cannot save or delete the work — not found / false", async () => {
  who.id = "u-act-b";
  await expect(saveWork(id, {}, form({ title: "ربوده", price: "1000", category: "kitchen" }))).rejects.toThrow("NEXT_NOT_FOUND");
  expect(await deleteWork(id)).toBe(false);
  expect(await deleteWork(42)).toBe(false);
  expect((await getWork(id))?.title).toBe("کوزه‌ی تازه");
});

it("F-12.R24 deleteWork: the owner removes the work; it is gone for buyers and cannot be saved again", async () => {
  expect(await deleteWork(id)).toBe(true);
  expect(await getWork(id)).toBeNull();
  await expect(saveWork(id, {}, form({ title: "دوباره", price: "1000", category: "kitchen" }))).rejects.toThrow("NEXT_NOT_FOUND");
});
