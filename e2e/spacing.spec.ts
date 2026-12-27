import { expect, test } from "@playwright/test";

// Brand §8.1 ★ rows: the air under the header is --page-top (64px phones, 128px wide), measured header rule → first line.
for (const [w, h, top] of [[390, 844, 64], [1280, 900, 128]] as const) {
  for (const [path, sel] of [["/works/bowl", "main h1"], ["/artists/maryam", "main h1"], ["/cart", "main h1"], ["/sign-in", "main h1"]] as const) {
    test(`${path} keeps --page-top (${top}px) under the header at ${w}px`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.goto(path);
      const header = (await page.locator("body > header, header").first().boundingBox())!;
      // The photo leads on the product page, and on wide artist pages (the name sits beside it, vertically centred).
      const media = path.startsWith("/works") ? "main article" : path.startsWith("/artists") && w >= 900 ? "main figure" : sel;
      const first = (await page.locator(media).first().boundingBox())!;
      expect(Math.abs(first.y - (header.y + header.height) - top)).toBeLessThanOrEqual(12);
    });
  }
}
