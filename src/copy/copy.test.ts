import { expect, it } from "vitest";
import { copy } from ".";

const strings = (v: unknown): string[] =>
  typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(strings) : [];

it("uses Persian ی and ک, never Arabic ي or ك", () => {
  for (const s of strings(copy)) expect(s).not.toMatch(/[يك]/);
});

it("has no Latin digits", () => {
  for (const s of strings(copy)) expect(s).not.toMatch(/[0-9]/);
});

it("pins brand line, verses and badge to the spec", () => {
  expect(copy.common.brandLine).toBe("کار دست، با امضای سازنده‌اش");
  expect(copy.home.hero.artistVerse).toBe("هنر چشمهٔ زاینده است و دولت پاینده");
  expect(copy.home.hero.buyerVerse).toBe("دست از طلب ندارم تا کامِ من برآید");
  expect(copy.common.badge).toBe("دست‌ساز تأییدشده");
});

it("states two seller plans and the main policies", () => {
  expect(copy.sell.terms.plans.map((p) => [p.monthly, p.pct])).toEqual([["۴۹۰٬۰۰۰", "۱۰٪"], ["۱٬۴۹۰٬۰۰۰", "۴٪"]]);
  expect(copy.sell.terms.items.map((i) => i.title)).toEqual(["ارسال", "تسویه", "مرجوعی", "انتشار و بررسی"]);
});
