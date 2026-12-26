import { expect, test } from "@playwright/test";

// Brand §8.1 ★ rows: the air under the header is --page-top (64px phones, 128px wide), measured header rule → first line.
for (const [w, h, top] of [[390, 844, 64], [1280, 900, 128]] as const) {
  for (const [path, sel] of [["/works/bowl", "main h1"], ["/artists/maryam", "main header"], ["/cart", "main h1"], ["/sign-in", "main h1"]] as const) {
    test(`${path} keeps --page-top (${top}px) under the header at ${w}px`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.goto(path);
      const header = (await page.locator("body > header, header").first().boundingBox())!;
      const media = path.startsWith("/works") ? "main article" : sel; // the photo leads on every width
      const first = (await page.locator(media).first().boundingBox())!;
      expect(Math.abs(first.y - (header.y + header.height) - top)).toBeLessThanOrEqual(12);
    });
  }
}

test("/sell opens with 45% of the window as air before the verse", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/sell");
  expect((await page.locator("main blockquote").boundingBox())!.y).toBeGreaterThanOrEqual(900 * 0.45);
});
