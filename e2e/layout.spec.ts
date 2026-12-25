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
