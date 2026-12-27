import { expect, test } from "@playwright/test";

// DESIGN-SYSTEM v2 on the artist side: /sell reads from the start edge like /shop's twin, its header links land on real
// sections, and the chooser stays the one centred screen.
for (const width of [390, 768, 1280]) {
  test(`/sell hero verse starts at the start edge at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/sell");
    const verse = page.locator("main blockquote").first();
    await expect(verse).toBeVisible();
    const [text, box] = await verse.locator("p").evaluate((n) => {
      const r = document.createRange();
      r.selectNodeContents(n);
      return [r.getBoundingClientRect().right, n.getBoundingClientRect().right];
    });
    expect(Math.abs(text - box)).toBeLessThanOrEqual(2);
  });
}

test("/sell header section links point at sections on the page", async ({ page }) => {
  await page.goto("/sell");
  const links = page.locator("header").getByRole("navigation", { name: "بخش‌های دستینه" }).getByRole("link");
  const hrefs = (await links.evaluateAll((els) => els.map((e) => e.getAttribute("href")))).filter((h) => h?.startsWith("/sell#"));
  expect(hrefs.length).toBe(3);
  for (const href of hrefs) await expect(page.locator(`main section#${href!.split("#")[1]}`)).toHaveCount(1);
});

test("the chooser doors are centred, side by side on wide screens", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  const doors = page.locator("main section > div");
  await expect(doors).toHaveCount(2);
  const [a, b] = [(await doors.nth(0).boundingBox())!, (await doors.nth(1).boundingBox())!];
  expect(Math.abs(a.y - b.y)).toBeLessThanOrEqual(1);
  expect(await doors.nth(0).evaluate((n) => getComputedStyle(n).textAlign)).toBe("center");
});
