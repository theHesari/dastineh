import { expect, test } from "@playwright/test";

const sizes = [[390, 844], [768, 1024], [1920, 1080]] as const;

for (const [width, height] of sizes) {
  test(`chooser fills the screen at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const doors = (await page.locator("main section").first().boundingBox())!;
    expect(Math.abs(doors.y + doors.height - height)).toBeLessThanOrEqual(1);
  });

  for (const [path, sel] of [["/shop", "main blockquote"], ["/sell", "main blockquote"], ["/search?occasion=yalda", "main h1"], ["/artists/maryam", "main h1"], ["/cart", "main h1"], ["/sign-in", "main h1"]] as const) {
    test(`${path} content is centered at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      const el = page.locator(sel).first();
      await expect(el).toBeVisible();
      const box = (await el.boundingBox())!;
      expect(Math.abs(box.x + box.width / 2 - width / 2)).toBeLessThanOrEqual(2);
      expect(await el.evaluate((n) => getComputedStyle(n).textAlign)).toBe("center");
    });
  }
}

test("phone header stays on one row", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/shop");
  expect((await page.locator("header").boundingBox())!.height).toBeLessThan(90);
});

test("sell reasons never leave one alone on a row", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/sell");
  const tops = await page.locator("main h3").evaluateAll((els) => els.slice(0, 3).map((e) => Math.round(e.getBoundingClientRect().top)));
  expect(new Set(tops).size === 1 || new Set(tops).size === 3).toBe(true);
});

test("/shop hero: verse after --page-top, chips on one row, then a shelf of real works in arches", async ({ page }) => {
  for (const [w, h, arches] of [[1280, 900, 5], [390, 844, 3]] as const) {
    await page.setViewportSize({ width: w, height: h });
    await page.goto("/shop");
    const header = (await page.locator("header").first().boundingBox())!;
    const verse = (await page.locator("main blockquote").boundingBox())!;
    expect(Math.abs(verse.y - (header.y + header.height) - (w < 900 ? 64 : 128))).toBeLessThanOrEqual(12);
    const a = (await page.getByRole("link", { name: "یلدا" }).first().boundingBox())!;
    const b = (await page.getByRole("link", { name: "دکور خانه" }).first().boundingBox())!;
    if (w >= 900) expect(Math.abs(a.y - b.y)).toBeLessThan(4); // occasions and types share one row
    const shelf = page.locator("main section").first().locator('a[href^="/works/"]:visible');
    await expect(shelf).toHaveCount(arches);
    await expect.poll(() => shelf.first().locator("img").evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth)).toBeGreaterThan(0);
  }
});

test("/shop sections come in order: fresh works, occasions, types, an artist, tell us, sell", async ({ page }) => {
  await page.goto("/shop");
  const titles = ["تازه از کارگاه‌ها", "برای مناسبت‌ها", "بر اساس نوع کار", "آشنایی با هنرمند", "چیزی را که می‌خواستید پیدا نکردید؟", "هنرمند هستید؟"];
  for (const t of titles) await expect(page.getByRole("heading", { level: 2, name: t })).toBeVisible();
  const ys = await Promise.all(titles.map(async (t) => (await page.getByRole("heading", { level: 2, name: t }).boundingBox())!.y));
  expect([...ys].sort((x, y) => x - y)).toEqual(ys);
});

test("product photos zoom in slowly on hover", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/search?occasion=yalda");
  const card = page.locator('a[href="/works/bowl"]:visible');
  await card.hover();
  await expect.poll(() => card.locator("img").evaluate((i) => new DOMMatrix(getComputedStyle(i).transform).a)).toBeGreaterThan(1.04);
});

test("product page: photos and details side by side; the shorter column stays still while the other scrolls", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 560 });
  await page.goto("/works/bowl");
  await page.getByRole("heading", { level: 1 }).waitFor();
  const media = page.locator("[data-part=gallery]");
  const info = page.locator("[data-part=details]");
  const [m0, i0] = [(await media.boundingBox())!, (await info.boundingBox())!];
  expect(Math.abs(m0.y - i0.y)).toBeLessThan(4); // same row
  expect(m0.x).toBeGreaterThan(i0.x); // RTL: photos on the right
  const step = Math.max(10, Math.abs(m0.height - i0.height) - 4); // within the sticky range of the shorter column
  const top = await page.evaluate(() => document.documentElement.scrollTop);
  await page.evaluate((y) => window.scrollTo(0, y), top + (m0.y - 32) + step);
  await page.waitForTimeout(200);
  const [m1, i1] = [(await media.boundingBox())!, (await info.boundingBox())!];
  const moved = (a: number, b: number) => Math.abs(a - b);
  const stillMedia = moved(m1.y, 32) < 2 && moved(i1.y, 32) > step - 4;
  const stillInfo = moved(i1.y, 32) < 2 && moved(m1.y, 32) > step - 4;
  expect(stillMedia || stillInfo).toBe(true);
});

test("product page stacks photo above details on phones", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/works/bowl");
  await page.getByRole("heading", { level: 1 }).waitFor();
  const m = (await page.locator("[data-part=gallery]").boundingBox())!;
  const i = (await page.locator("[data-part=details]").boundingBox())!;
  expect(m.y + m.height).toBeLessThanOrEqual(i.y + 1);
});

test("/sell opens like /shop: half a page of air, then the verse and one action", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/sell");
  expect((await page.locator("main blockquote").boundingBox())!.y).toBeGreaterThanOrEqual(900 * 0.4);
});

test("system pages: illustration, title, text and actions sit close together", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/missing-page");
  const art = (await page.locator("main img").boundingBox())!;
  const title = (await page.getByRole("heading", { level: 1 }).boundingBox())!;
  const action = (await page.getByRole("link", { name: "بازگشت به صفحه‌ی اصلی" }).boundingBox())!;
  expect(title.y - (art.y + art.height)).toBeLessThan(64);
  expect(action.y - (title.y + title.height)).toBeLessThan(140);
});
