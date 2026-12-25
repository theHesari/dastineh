// @vitest-environment node
import { afterAll, beforeEach, expect, it } from "vitest";
import { sql } from "@/db/client";
import { createSession, deleteSession, getUserBySession, requestCode, verifyCode } from "./auth";

const PHONE = "09120000001";
beforeEach(async () => {
  process.env.DEV_OTP = "on";
  await sql`delete from otp_codes where phone like '0912000000%'`;
  await sql`delete from sessions where user_id in (select id from users where phone like '0912000000%')`;
  await sql`delete from users where phone like '0912000000%'`;
});
afterAll(() => sql.end());

const code = async (phone = PHONE) => {
  const r = await requestCode(phone, "1.1.1.1");
  if (!r.ok || !r.devCode) throw new Error("no code");
  return r.devCode;
};

it("signs up a new number with a name and stores no raw code", async () => {
  const c = await code();
  expect(c).toMatch(/^\d{5}$/);
  expect(await verifyCode(PHONE, c)).toEqual({ ok: false, reason: "name" });
  const r = await verifyCode(PHONE, c, "مریم");
  expect(r).toMatchObject({ ok: true, isNew: true });
  const [row] = await sql`select code_hash from otp_codes where phone = ${PHONE}`;
  expect(row.code_hash).not.toContain(c);
  expect(await verifyCode(PHONE, c, "مریم")).toMatchObject({ ok: false }); // used
});

it("accepts Persian digits in the code and phone", async () => {
  const c = await code();
  const persian = c.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
  expect(await verifyCode("۰۹۱۲۰۰۰۰۰۰۱", persian, "سارا")).toMatchObject({ ok: true });
});

it("locks a code after five wrong tries and rejects expired codes", async () => {
  const c = await code();
  for (let i = 0; i < 5; i++) expect(await verifyCode(PHONE, "00000" === c ? "11111" : "00000", "x")).toMatchObject({ reason: "wrong" });
  expect(await verifyCode(PHONE, c, "x")).toEqual({ ok: false, reason: "tries" });
  const fresh = await code();
  await sql`update otp_codes set expires_at = now() - interval '1 second' where phone = ${PHONE}`;
  expect(await verifyCode(PHONE, fresh, "x")).toEqual({ ok: false, reason: "expired" });
});

it("rate-limits code requests per number", async () => {
  for (let i = 0; i < 3; i++) expect((await requestCode(PHONE, "2.2.2.2")).ok).toBe(true);
  expect(await requestCode(PHONE, "2.2.2.2")).toEqual({ ok: false, reason: "rate" });
  expect(await requestCode("021", "2.2.2.2")).toEqual({ ok: false, reason: "phone" });
});

it("never returns the code when dev mode is off", async () => {
  delete process.env.DEV_OTP;
  const r = await requestCode("09120000002", "3.3.3.3");
  expect(r).toEqual({ ok: true });
});

it("round-trips a session and stores only its hash", async () => {
  const c = await code();
  const r = await verifyCode(PHONE, c, "علی");
  if (!r.ok) throw new Error("verify failed");
  const token = await createSession(r.userId);
  expect((await getUserBySession(token))?.phone).toBe(PHONE);
  const [row] = await sql`select token_hash from sessions where user_id = ${r.userId}`;
  expect(row.token_hash).not.toBe(token);
  await deleteSession(token);
  expect(await getUserBySession(token)).toBeNull();
});
