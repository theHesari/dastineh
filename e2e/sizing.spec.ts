import { expect, test } from "@playwright/test";

const sizes = [[390, 844], [768, 1024], [1920, 1080]] as const;

for (const [width, height] of sizes) {
  test(`chooser fills the screen at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const doors = (await page.locator("main section").first().boundingBox())!;
    expect(Math.abs(doors.y + doors.height - height)).toBeLessThanOrEqual(1);
  });

  for (const [path, sel] of [["/shop", "main blockquote"], ["/sell", "main blockquote"], ["/works/bowl", "main h1"], ["/search?occasion=yalda", "main h1"], ["/artists/maryam", "main h1"], ["/cart", "main h1"], ["/sign-in", "main h1"]] as const) {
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
