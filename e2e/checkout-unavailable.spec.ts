import { expect, test } from "@playwright/test";

test("payment-unavailable page explains and links back, without a verse", async ({ page }) => {
  await page.goto("/checkout/unavailable");
  await expect(page.getByRole("heading", { name: "پرداخت آنلاین هنوز فعال نیست" })).toBeVisible();
  await expect(page.getByRole("link", { name: "بازگشت به سبد" })).toBeVisible();
  await expect(page.locator("blockquote")).toHaveCount(0);
});
