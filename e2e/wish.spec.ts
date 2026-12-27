import { expect, test } from "@playwright/test";
import { copy } from "../src/copy";

const w = copy.wish;

test("F-02.R13: a buyer tells us what they couldn't find; the number only if they want; errors keep what was typed", async ({ page }) => {
  await page.goto("/shop");
  const form = page.locator("form").filter({ has: page.getByLabel(w.wish.body) });
  await form.getByRole("button", { name: w.send }).click();
  await expect(page.getByText(w.errors.body.required)).toBeVisible();
  await page.getByLabel(w.wish.body).fill("سرویس چای‌خوری مسی برای شش نفر");
  await expect(form.getByLabel(w.phone)).toHaveCount(0);
  await form.getByRole("button", { name: new RegExp(w.addPhone) }).click();
  await form.getByLabel(w.phone).fill("12345");
  await form.getByRole("button", { name: w.send }).click();
  await expect(page.getByText(w.errors.phone.invalid)).toBeVisible();
  await expect(page.getByLabel(w.wish.body)).toHaveValue("سرویس چای‌خوری مسی برای شش نفر");
  await form.getByLabel(w.phone).fill("۰۹۱۲۱۲۳۴۵۶۷");
  await form.getByRole("button", { name: w.send }).click();
  await expect(page.getByText(w.wish.sent)).toBeVisible();
});

test("F-03.R14: an artist's question on /sell asks for the number so the team can answer", async ({ page }) => {
  await page.goto("/sell");
  const form = page.locator("form").filter({ has: page.getByLabel(w.question.body) });
  await page.getByLabel(w.question.body).fill("کار شکستنی را چطور بسته‌بندی کنم؟");
  await form.getByRole("button", { name: w.send }).click();
  await expect(page.getByText(w.errors.phone.required)).toBeVisible();
  await form.getByLabel(w.phone).fill("09121234567");
  await form.getByRole("button", { name: w.send }).click();
  await expect(page.getByText(w.question.sent)).toBeVisible();
});
