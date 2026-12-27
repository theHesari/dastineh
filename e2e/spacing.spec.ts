import { expect, test } from "@playwright/test";

// DESIGN-SYSTEM §3: the first line sits --page-top under the header (32px phones, 64px wide), measured header rule → first line.
for (const [w, h, top] of [[390, 844, 32], [1280, 900, 64]] as const) {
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
