import { expect, test, type Page } from "@playwright/test";

const add = async (page: Page, id: string) => {
  await page.goto(`/works/${id}`);
  await page.getByRole("button", { name: "افزودن به سبد" }).click();
  await expect(page.getByRole("status")).toContainText("به سبد اضافه شد");
};

test("F-08: cart groups by artist, changes quantity, totals and keeps its contents", async ({ page }) => {
  await add(page, "bowl");
  await add(page, "candle");
  await page.goto("/cart");
  await expect(page.getByRole("heading", { level: 1, name: "سبد خرید" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2 })).toHaveText(["مریم احمدی", "علی رضایی"]);
  await expect(page.getByTestId("cart-total")).toHaveText(/۸۷۰٬۰۰۰/);
  await page.getByRole("button", { name: "یکی بیشتر از کاسه‌ی سفالی لعاب‌دار" }).click();
  await expect(page.getByTestId("cart-total")).toHaveText(/۱٬۳۵۰٬۰۰۰/);
  await page.reload();
  await expect(page.getByTestId("cart-total")).toHaveText(/۱٬۳۵۰٬۰۰۰/);
  await page.getByRole("button", { name: "حذف جاشمعی مسی چکش‌کاری‌شده از سبد" }).click();
  await expect(page.getByTestId("cart-total")).toHaveText(/۹۶۰٬۰۰۰/);
});

test("F-09: continue goes to payment-unavailable and the cart stays intact", async ({ page }) => {
  await add(page, "bowl");
  await page.goto("/cart");
  await expect(page.locator('[data-variant="primary"]:visible')).toHaveCount(1);
  await page.getByRole("link", { name: "ادامه‌ی خرید" }).click();
  await expect(page.getByRole("heading", { name: "پرداخت آنلاین هنوز فعال نیست" })).toBeVisible();
  await page.getByRole("link", { name: "بازگشت به سبد" }).click();
  await expect(page.getByText("کاسه‌ی سفالی لعاب‌دار")).toBeVisible();
});

test("F-08.R8: empty cart suggests a next step", async ({ page }) => {
  await page.goto("/cart");
  await expect(page.getByText("سبد خریدتان خالی است.")).toBeVisible();
  await expect(page.getByRole("link", { name: "دیدن کارها" })).toHaveAttribute("href", "/shop");
});

test("a work that no longer exists is removed with a note", async ({ page }) => {
  await page.goto("/cart");
  await page.evaluate(() => localStorage.setItem("dastineh_cart", JSON.stringify([{ id: "gone", qty: 1 }, { id: "bowl", qty: 1 }])));
  await page.reload();
  await expect(page.getByText("در دسترس نیست", { exact: false })).toBeVisible();
  await expect(page.getByTestId("cart-total")).toHaveText(/۴۸۰٬۰۰۰/);
});

test("the header shows how many items are in the cart", async ({ page }) => {
  await add(page, "bowl");
  await expect(page.getByRole("link", { name: /سبد خرید/ })).toContainText("۱");
});
