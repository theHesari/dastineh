import { expect, test } from "@playwright/test";

test("F-06: product page shows details, maker, badge and one primary", async ({ page }) => {
  await page.goto("/works/bowl");
  await expect(page.getByRole("heading", { level: 1, name: "کاسه‌ی سفالی لعاب‌دار" })).toBeVisible();
  await expect(page.getByText("۴۸۰٬۰۰۰")).toBeVisible();
  await expect(page.getByText("سفال، لعاب")).toBeVisible();
  await expect(page.getByRole("link", { name: /مریم احمدی/ }).first()).toHaveAttribute("href", "/artists/maryam");
  await page.getByRole("button", { name: "دست‌ساز تأییدشده" }).click();
  await expect(page.getByText("تیم دستینه نمونه‌ی کار این هنرمند", { exact: false })).toBeVisible();
  await expect(page.locator('[data-variant="primary"]:visible')).toHaveCount(1);
  await expect(page.locator('[data-variant="primary"]:visible')).toHaveText("افزودن به سبد");
});

test("F-06.R11: empty optional fields are omitted", async ({ page }) => {
  await page.goto("/works/candle");
  await expect(page.getByText("سفال، لعاب")).toHaveCount(0);
  await expect(page.locator("dl dt")).toHaveText(["نوع کار", "مناسبت"]); // no materials or dimensions
});

test("F-05.UC1: from /shop, «یلدا» → a work → add to cart in three taps", async ({ page }) => {
  await page.goto("/shop");
  await page.getByRole("link", { name: "یلدا" }).first().click();
  await expect(page).toHaveURL(/\/occasions\/yalda$/);
  await expect(page.locator('a[href^="/works/"]:visible')).toHaveCount(9);
  await page.locator('a[href^="/works/"]:visible').first().click();
  await page.getByRole("button", { name: "افزودن به سبد" }).click();
  await expect(page.getByRole("status").filter({ hasText: "به سبد اضافه شد" })).toBeVisible();
});

test("F-06.R7: unknown work shows the not-found page", async ({ page }) => {
  // The proxy answers a missing work with 404 before the page streams (F-06.R7); the not-found page shows.
  await page.goto("/works/missing");
  await expect(page.getByRole("heading", { name: "این صفحه پیدا نشد" })).toBeVisible();
  await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
});

test("F-06: choose a quantity, add, and see how many are already in the basket", async ({ page }) => {
  await page.goto("/works/bowl");
  await expect(page.getByTestId("in-basket")).toHaveCount(0);
  await page.getByRole("button", { name: "یکی بیشتر از کاسه‌ی سفالی لعاب‌دار" }).click();
  await page.getByRole("button", { name: "یکی بیشتر از کاسه‌ی سفالی لعاب‌دار" }).click();
  await page.getByRole("button", { name: "افزودن به سبد" }).click();
  await expect(page.getByRole("status").filter({ hasText: "به سبد اضافه شد" })).toBeVisible();
  await expect(page.getByTestId("in-basket")).toContainText("۳ عدد از این کار در سبد شماست.");
  await page.reload();
  await expect(page.getByTestId("in-basket")).toContainText("۳ عدد");
  await page.getByRole("button", { name: "افزودن به سبد" }).click();
  await expect(page.getByTestId("in-basket")).toContainText("۴ عدد");
});

test("F-06.R15: a one-of-a-kind work can be added once; then the basket holds all there is", async ({ page }) => {
  await page.goto("/works/kilim");
  await expect(page.getByRole("button", { name: /^یکی بیشتر از/ })).toBeDisabled();
  await page.getByRole("button", { name: "افزودن به سبد" }).click();
  await expect(page.getByRole("button", { name: "همه‌ی موجودی در سبد شماست" })).toBeDisabled();
  await page.goto("/cart");
  await expect(page.getByRole("button", { name: /^یکی بیشتر از/ })).toBeDisabled();
});
