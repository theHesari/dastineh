import { expect, test } from "@playwright/test";

const sizes = [[390, 844], [768, 1024], [1920, 1080]] as const;

for (const [width, height] of sizes) {
  test(`chooser fills the screen at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const doors = (await page.locator("main section").first().boundingBox())!;
    expect(Math.abs(doors.y + doors.height - height)).toBeLessThanOrEqual(1);
  });

  for (const path of ["/shop", "/sell"]) {
    test(`${path} shares one content edge with the header at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      const edge = async (sel: string) => Math.round((await page.locator(sel).first().boundingBox())!.x + (await page.locator(sel).first().boundingBox())!.width);
      const logo = await edge("header a");
      const heading = await edge("main blockquote");
      expect(Math.abs(logo - heading)).toBeLessThanOrEqual(1);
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
