import { expect, test } from "@playwright/test";

// DESIGN-SYSTEM §3: the first line sits --page-top under the header (32px phones, 64px wide), measured header rule → first line.
// Pages that open with a breadcrumb put it 32px under the header on every width (§6).
for (const [w, h, top] of [[390, 844, 32], [1280, 900, 64]] as const) {
  for (const [path, sel] of [["/works/bowl", "crumb"], ["/artists/maryam", "crumb"], ["/search", "crumb"], ["/occasions/yalda", "crumb"], ["/cart", "main h1"], ["/sign-in", "main h1"]] as const) {
    test(`${path} keeps its first line under the header at ${w}px`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.goto(path);
      const header = (await page.locator("body > header, header").first().boundingBox())!;
      const first = (await page.locator(sel === "crumb" ? 'main nav[aria-label="مسیر صفحه"] ol' : sel).first().boundingBox())!;
      expect(Math.abs(first.y - (header.y + header.height) - (sel === "crumb" ? 32 : top))).toBeLessThanOrEqual(12);
    });
  }
}
