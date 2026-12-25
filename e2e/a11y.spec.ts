import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { resetAuth, signIn } from "./helpers/auth";

for (const path of ["/", "/shop", "/sell", "/search?occasion=yalda", "/search?q=گلدان", "/works/bowl", "/artists/maryam", "/cart", "/sign-in", "/checkout/unavailable", "/missing-page"]) {
  test(`no axe violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    // Check after streamed content (inside <Suspense>) has arrived.
    await expect(page.locator("[aria-busy='true']")).toHaveCount(0);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);
  });
}

test("no axe violations on the signed-in artist screens", async ({ page }) => {
  await resetAuth();
  await signIn(page, "09130000040", { name: "نرگس", next: "/dashboard/works/new" });
  for (const path of ["/dashboard/works/new", "/dashboard"]) {
    await page.goto(path);
    await expect(page.locator("[aria-busy='true']")).toHaveCount(0);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${path} ${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);
  }
});
