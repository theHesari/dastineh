import { expect, test } from "@playwright/test";

test("F-07: artist page shows the maker, badge explanation and their works", async ({ page }) => {
  await page.goto("/artists/maryam");
  await expect(page.getByRole("heading", { level: 1, name: "مریم احمدی" })).toBeVisible();
  await expect(page.getByText("سفالگر · لالجین")).toBeVisible();
  await page.getByRole("button", { name: "دست‌ساز تأییدشده" }).click();
  await expect(page.getByText("تیم دستینه نمونه‌ی کار این هنرمند", { exact: false })).toBeVisible();
  await expect(page.locator('a[href^="/works/"]:visible')).toHaveCount(2);
});

test("F-07: unverified artist has no badge", async ({ page }) => {
  await page.goto("/artists/fatemeh");
  await expect(page.getByText("دست‌ساز تأییدشده")).toHaveCount(0);
});

test("F-07: unknown artist shows the not-found page", async ({ page }) => {
  await page.goto("/artists/missing");
  await expect(page.getByRole("heading", { name: "این صفحه پیدا نشد" })).toBeVisible();
});

test("the product page links to its artist", async ({ page }) => {
  await page.goto("/works/candle");
  await page.getByRole("link", { name: /علی رضایی/ }).first().click();
  await expect(page.getByRole("heading", { level: 1, name: "علی رضایی" })).toBeVisible();
});
