import { expect, test } from "@playwright/test";
import { copy } from "../src/copy";

const doors = copy.home.chooser;

test("UC-0a: the buyer door is remembered", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: doors.buyerDoor }).click();
  await expect(page).toHaveURL(/\/shop$/);
  await page.goto("/");
  await expect(page).toHaveURL(/\/shop$/);
});

test("UC-0b: the switch link changes the remembered side", async ({ page }) => {
  await page.goto("/go/shop");
  await page.getByRole("link", { name: copy.home.switchToSell }).click();
  await expect(page).toHaveURL(/\/sell$/);
  await page.goto("/");
  await expect(page).toHaveURL(/\/sell$/);
  await page.getByRole("link", { name: copy.sell.switchToShop }).click();
  await expect(page).toHaveURL(/\/shop$/);
});

test("UC-0c: a landing asked for directly is never redirected away", async ({ page }) => {
  await page.goto("/go/shop");
  await page.goto("/sell");
  await expect(page).toHaveURL(/\/sell$/);
});

test("an unknown remembered value shows the chooser", async ({ page, context }) => {
  await context.addCookies([{ name: "dastineh_path", value: "admin", url: "http://localhost:3100" }]);
  await page.goto("/");
  await expect(page).toHaveURL(/:3100\/$/);
  await expect(page.getByRole("link", { name: doors.artistDoor })).toBeVisible();
});

for (const [path, seal, indigo] of [["/", 0, 0], ["/shop", 1, 0], ["/sell", 0, 1]] as const) {
  test(`${path} has ${seal} seal and ${indigo} indigo primary`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('[data-variant="primary"]')).toHaveCount(seal);
    await expect(page.locator('[data-variant="artist"]')).toHaveCount(indigo);
  });
}

test("/sell states the fee and three reasons", async ({ page }) => {
  await page.goto("/sell");
  await expect(page.getByText(copy.sell.fees)).toBeVisible();
  for (const item of copy.sell.why) await expect(page.getByRole("heading", { name: item.title })).toBeVisible();
});
