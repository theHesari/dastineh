// @vitest-environment node
import { afterAll, beforeAll, expect, it } from "vitest";
import { sql } from "@/db/client";
import { validateAddress } from "@/features/checkout/validate";
import { addAddress, deleteAddress, getAddress, listAddresses, MAX_ADDRESSES } from "./addresses";

const home = { recipient: "سارا محمدی", phone: "09121234567", province: "تهران", city: "تهران", street: "خیابان ولیعصر، کوچه‌ی بهار، پلاک ۱۲", postalCode: "1234567890" };
const form = (o: Record<string, string>) => { const f = new FormData(); for (const [k, v] of Object.entries(o)) f.set(k, v); return f; };

beforeAll(async () => {
  await sql`insert into users (id, phone, name) values ('u-addr-a', '09130001111', 'الف'), ('u-addr-b', '09130002222', 'ب') on conflict do nothing`;
});
afterAll(async () => {
  await sql`delete from users where id in ('u-addr-a', 'u-addr-b')`;
  await sql.end();
});

it("keeps several addresses per user, newest first", async () => {
  await addAddress("u-addr-a", home);
  await addAddress("u-addr-a", { ...home, city: "کرج", province: "البرز" });
  expect((await listAddresses("u-addr-a")).map((a) => a.city)).toEqual(["کرج", "تهران"]);
});

it("another user's address id is neither readable nor deletable (Review Focus 1)", async () => {
  const [mine] = await listAddresses("u-addr-a");
  expect(await getAddress("u-addr-b", mine.id)).toBeNull();
  expect(await deleteAddress("u-addr-b", mine.id)).toBe(false);
  expect(await getAddress("u-addr-a", mine.id)).not.toBeNull();
  expect(await deleteAddress("u-addr-a", mine.id)).toBe(true);
});

it(`stops at ${MAX_ADDRESSES} addresses, even with parallel submits`, async () => {
  const results = await Promise.all(Array.from({ length: 12 }, () => addAddress("u-addr-b", home)));
  expect(results.filter((r) => r.ok)).toHaveLength(MAX_ADDRESSES);
  expect(await listAddresses("u-addr-b")).toHaveLength(MAX_ADDRESSES);
});

it("validates: Persian digits accepted, landline / short postal code / empty / overlong rejected (Review Focus 2)", () => {
  const ok = validateAddress(form({ ...home, phone: "۰۹۱۲ ۱۲۳ ۴۵۶۷", postalCode: "۱۲۳۴۵-۶۷۸۹۰" }));
  expect(ok).toEqual({ ok: true, address: home });
  const bad = validateAddress(form({ ...home, phone: "02188776655", postalCode: "123456789", recipient: " ", street: "x".repeat(2000), province: "جایی" }));
  expect(bad).toEqual({ ok: false, errors: { recipient: "required", street: "invalid", province: "required", phone: "invalid", postalCode: "invalid" } });
  expect(validateAddress(form({})).ok).toBe(false);
});
