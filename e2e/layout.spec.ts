import { expect, test } from "@playwright/test";

for (const width of [320, 390, 768, 1280]) {
  test(`no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ["/", "/checkout/unavailable"]) {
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
