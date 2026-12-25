import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const path of ["/", "/shop", "/sell", "/search?occasion=yalda", "/search?q=گلدان", "/works/bowl", "/artists/maryam", "/cart", "/checkout/unavailable", "/missing-page"]) {
  test(`no axe violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    // Check after streamed content (inside <Suspense>) has arrived.
    await expect(page.locator("[aria-busy='true']")).toHaveCount(0);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);
  });
}
