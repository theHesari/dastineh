import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { ADMIN, makeTeam, resetAuth, signIn } from "./helpers/auth";

for (const path of ["/", "/shop", "/sell", "/search?occasion=yalda", "/search?q=گلدان", "/works/bowl", "/artists/maryam", "/cart", "/sign-in", "/occasions/nowruz", "/occasions/yalda", "/checkout/unavailable", "/missing-page"]) {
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
  for (const path of ["/dashboard/works/new", "/dashboard", "/dashboard/about"]) {
    await page.goto(path);
    await expect(page.locator("[aria-busy='true']")).toHaveCount(0);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${path} ${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);
  }
});

test("no axe violations on the admin screens (F-21)", async ({ page }) => {
  await resetAuth();
  await signIn(page, "09130000041", { name: "عضو تیم", next: "/shop" });
  await makeTeam("09130000041");
  for (const path of ["/admin", "/admin/orders", "/admin/artists", "/admin/works", "/admin/users", "/admin/verifications", "/admin/reports", "/admin/messages", "/admin/occasions", "/admin/team", "/admin/log", "/admin/orders/1", "/admin/artists/narges", "/admin/users"]) {
    await page.goto(`${ADMIN}${path}`);
    await expect(page.locator("[aria-busy='true']")).toHaveCount(0);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${path} ${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);
  }
});
