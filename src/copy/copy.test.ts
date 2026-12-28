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

it("gives every sample occasion its Brand §4 verse, as Ganjoor spells it", () => {
  const v = copy.occasions.verses;
  expect(v.yalda?.text).toBe("دوش وقتِ سَحَر، از غُصّه نجاتم دادند\nواندر آن ظلمتِ شب، آبِ حیاتم دادند");
  expect(v.nowruz?.text).toBe("برآمد باد صبح و بوی نوروز\nبه کام دوستان و بخت پیروز");
  expect(v.gift?.text).toBe("به چه کار آیدت ز گل طبقی؟\nاز گلستان من بِبَر ورقی");
});

it("states two seller plans and the main policies", () => {
  expect(copy.sell.terms.plans.map((p) => [p.monthly, p.pct])).toEqual([["۴۹۰٬۰۰۰", "۱۰٪"], ["۱٬۴۹۰٬۰۰۰", "۴٪"]]);
  expect(copy.sell.terms.items.map((i) => i.title)).toEqual(["ارسال", "تسویه", "مرجوعی", "انتشار و بررسی"]);
  // /sell's figures repeat the plans: the pro commission as the figure, the studio one in its line.
  expect(copy.sell.figures[1].n).toBe(copy.sell.terms.plans[1].pct);
  expect(copy.sell.figures[1].body).toContain(copy.sell.terms.plans[0].pct);
});
