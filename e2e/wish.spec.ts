import { expect, test } from "@playwright/test";
import { copy } from "../src/copy";

const w = copy.wish;

test("F-02.R13: a buyer tells us what they couldn't find; empty and wrong-phone requests show field errors", async ({ page }) => {
  await page.goto("/shop");
  const form = page.locator("form").filter({ has: page.getByLabel(w.body) });
  await form.getByRole("button", { name: w.send }).click();
  await expect(page.getByText(w.errors.body.required)).toBeVisible();
  await page.getByLabel(w.body).fill("سرویس چای‌خوری مسی برای شش نفر");
  await page.getByLabel(/شماره‌ی موبایل/).fill("12345");
  await form.getByRole("button", { name: w.send }).click();
  await expect(page.getByText(w.errors.phone.invalid)).toBeVisible();
  await expect(page.getByLabel(w.body)).toHaveValue("سرویس چای‌خوری مسی برای شش نفر");
  await page.getByLabel(/شماره‌ی موبایل/).fill("۰۹۱۲۱۲۳۴۵۶۷");
  await form.getByRole("button", { name: w.send }).click();
  await expect(page.getByText(w.sent)).toBeVisible();
});
