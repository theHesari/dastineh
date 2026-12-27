import { expect, it } from "vitest";
import { validateWish } from "./validate";

const form = (o: Record<string, string>) => { const f = new FormData(); for (const [k, v] of Object.entries(o)) f.set(k, v); return f; };

it("keeps the request tidy and the phone optional", () => {
  expect(validateWish(form({ body: "  سرویس   چای مسی \n برای شش نفر " }))).toEqual({ ok: true, wish: { kind: "wish", body: "سرویس چای مسی برای شش نفر", phone: null } });
  expect(validateWish(form({ body: "گلیم", phone: "۰۹۱۲ ۳۴۵ ۶۷۸۹" }))).toEqual({ ok: true, wish: { kind: "wish", body: "گلیم", phone: "09123456789" } });
});

it("refuses empty, overlong and wrong-phone requests", () => {
  expect(validateWish(form({ body: "   " }))).toEqual({ ok: false, errors: { body: "required" } });
  expect(validateWish(form({ body: "ب".repeat(301) }))).toEqual({ ok: false, errors: { body: "long" } });
  expect(validateWish(form({ body: "گلیم", phone: "12345" }))).toEqual({ ok: false, errors: { phone: "invalid" } });
});

it("an artist's question needs a mobile number (F-03.R14)", () => {
  expect(validateWish(form({ kind: "question", body: "بسته‌بندی کار شکستنی؟" }))).toEqual({ ok: false, errors: { phone: "required" } });
  expect(validateWish(form({ kind: "question", body: "بسته‌بندی؟", phone: "09121234567" }))).toMatchObject({ ok: true, wish: { kind: "question" } });
});
