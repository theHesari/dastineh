// @vitest-environment node
import { afterAll, beforeAll, expect, it } from "vitest";
import { sql } from "@/db/client";
import { validateAbout } from "@/features/about/validate";
import { ensureArtist, getArtist, getOwnAbout, saveAbout } from "./artists";

const form = (o: Record<string, string>) => { const f = new FormData(); for (const [k, v] of Object.entries(o)) f.set(k, v); return f; };
const story = { craft: "سفالگر", city: "همدان", bio: "از کودکی کنار چرخ پدرم بزرگ شدم.\n\n\n\nلعاب‌ها را خودم می‌سازم." };

beforeAll(async () => {
  await sql`insert into users (id, phone, name) values ('u-about-a', '09130003333', 'الف'), ('u-about-b', '09130004444', 'ب') on conflict do nothing`;
  await ensureArtist({ id: "u-about-a", name: "الف" });
  await ensureArtist({ id: "u-about-b", name: "ب" });
});
afterAll(async () => {
  await sql`delete from artists where user_id in ('u-about-a', 'u-about-b')`;
  await sql`delete from users where id in ('u-about-a', 'u-about-b')`;
  await sql.end();
});

it("a new artist has no story until they save one; then buyers can read it", async () => {
  expect((await getOwnAbout("u-about-a"))?.bio).toBeNull();
  const v = validateAbout(form(story));
  if (!v.ok) throw new Error("expected valid");
  expect(v.about.bio).toBe("از کودکی کنار چرخ پدرم بزرگ شدم.\n\nلعاب‌ها را خودم می‌سازم.");
  expect(await saveAbout("u-about-a", v.about)).toBe(true);
  const shown = await getArtist((await getOwnAbout("u-about-a"))!.id);
  expect([shown?.craft, shown?.city, shown?.bio]).toEqual(["سفالگر", "همدان", v.about.bio]);
});

it("saving only ever changes the signed-in user's own profile (Review Focus 1)", async () => {
  const v = validateAbout(form({ ...story, bio: "داستان ب" }));
  if (!v.ok) throw new Error("expected valid");
  await saveAbout("u-about-b", v.about);
  expect((await getOwnAbout("u-about-a"))?.bio).not.toBe("داستان ب");
  expect(await saveAbout("u-nobody", v.about)).toBe(false);
});

it("refuses empty, whitespace-only and over-long input (Review Focus 2)", () => {
  const bad = validateAbout(form({ craft: "  ", city: "ش".repeat(61), bio: " \n\t " }));
  expect(bad.ok ? null : bad.errors).toEqual({ craft: "required", city: "long", bio: "required" });
  const long = validateAbout(form({ ...story, bio: "ب".repeat(5000) }));
  expect(long.ok ? null : long.errors).toEqual({ bio: "long" });
  const ok = validateAbout(form({ craft: "زرگر", bio: "نقره کار می‌کنم." }));
  expect(ok.ok && ok.about.city).toBeNull();
});
