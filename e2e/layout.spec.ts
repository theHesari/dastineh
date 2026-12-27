import { expect, test } from "@playwright/test";

for (const width of [320, 390, 768, 1280]) {
  test(`no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ["/", "/shop", "/sell", "/search?occasion=yalda", "/works/bowl", "/artists/maryam", "/cart", "/sign-in", "/occasions/nowruz", "/checkout/unavailable", "/missing-page"]) {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
}

test("text stays visible when fonts are blocked", async ({ page }) => {
  await page.route(/\.woff2?$/, (route) => route.abort());
  await page.goto("/");
  const verse = page.getByText("دست از طلب ندارم تا کامِ من برآید");
  await expect(verse).toBeVisible();
  expect((await verse.boundingBox())!.height).toBeGreaterThan(0);
});

test("long maker names and titles stay inside their card at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/shop");
  const escaped = await page.evaluate(() => {
    const long = "عبدالرحمنبنمحمدسفالگرلالجینیبزرگ";
    return [...document.querySelectorAll('a[href^="/works/"]')].flatMap((card) => {
      card.querySelectorAll("bdi, span").forEach((n) => { if (n.childElementCount === 0 && !/\d|[۰-۹]/.test(n.textContent ?? "")) n.textContent = long; });
      const box = card.getBoundingClientRect();
      return [...card.querySelectorAll("*")].filter((n) => {
        const r = n.getBoundingClientRect();
        return r.width > 0 && (r.left < box.left - 1 || r.right > box.right + 1);
      }).map((n) => n.className || n.tagName);
    });
  });
  expect(escaped).toEqual([]);
});

test("product cards read from the right; the verified icon follows the maker's name (F-13.R14)", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/search?occasion=yalda");
  const card = page.locator('a[href="/works/bowl"]:visible');
  const title = card.locator("span").filter({ hasText: "کاسه‌ی سفالی لعاب‌دار" }).first();
  expect(await title.evaluate((el) => getComputedStyle(el).textAlign)).toMatch(/start|right/);
  const name = (await card.getByText("مریم احمدی").boundingBox())!;
  const mark = (await card.getByRole("img", { name: "دست‌ساز تأییدشده" }).boundingBox())!;
  expect(Math.abs(mark.y + mark.height / 2 - (name.y + name.height / 2))).toBeLessThan(8); // same line
  expect(mark.x).toBeLessThan(name.x); // RTL: right after the name
  expect(await card.getByText("دست‌ساز تأییدشده").count()).toBe(0);
  expect(await card.locator("svg rect[x='28']").count()).toBe(0); // not the seal
});

test("digits render in the number font (IBM Plex Sans Arabic), text stays Vazirmatn", async ({ page }) => {
  await page.goto("/works/bowl");
  const price = page.locator("article bdi").first();
  await expect(price).toBeVisible();
  expect(await price.evaluate((el) => getComputedStyle(el).fontFamily)).toMatch(/^"?Dastineh Digits"?, "?Vazirmatn Variable/);
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.fonts.check('16px "Dastineh Digits"', "۴۸۰"))).toBe(true);
});

test("phones show product cards in two columns", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/search?occasion=yalda");
  const cards = page.locator('a[href^="/works/"]:visible');
  await expect(cards).toHaveCount(9);
  const [a, b] = [(await cards.nth(0).boundingBox())!, (await cards.nth(1).boundingBox())!];
  expect(Math.abs(a.y - b.y)).toBeLessThan(2);
});
