import { expect, test, type Page } from "@playwright/test";

const add = async (page: Page, id: string) => {
  await page.goto(`/works/${id}`);
  await page.getByRole("button", { name: "افزودن به سبد" }).click();
  await expect(page.getByTestId("in-basket")).toBeVisible();
};

test("F-08: a clean list with photo, name, quantity and price; remove asks first", async ({ page }) => {
  await add(page, "bowl");
  await add(page, "candle");
  await page.goto("/cart");
  await expect(page.getByRole("heading", { level: 1, name: "سبد خرید" })).toBeVisible();
  const rows = page.locator("main li:visible");
  await expect(rows).toHaveCount(2);
  await expect(rows.first().locator("img, svg").first()).toBeVisible();
  await expect(page.getByTestId("cart-total")).toHaveText(/۸۷۰٬۰۰۰/);
  await page.getByRole("button", { name: "یکی بیشتر از کاسه‌ی سفالی لعاب‌دار" }).click();
  await expect(page.getByTestId("cart-total")).toHaveText(/۱٬۳۵۰٬۰۰۰/);
  await page.reload();
  await expect(page.getByTestId("cart-total")).toHaveText(/۱٬۳۵۰٬۰۰۰/);
  const remove = page.getByRole("button", { name: "حذف جاشمعی مسی چکش‌کاری‌شده از سبد" });
  await remove.click();
  await page.getByRole("dialog").getByRole("button", { name: "انصراف" }).click();
  await expect(page.getByTestId("cart-total")).toHaveText(/۱٬۳۵۰٬۰۰۰/);
  await expect(remove).toBeFocused();
  await remove.click();
  await page.getByRole("dialog").getByRole("button", { name: "حذف" }).click();
  await expect(page.getByRole("status").filter({ hasText: "از سبد حذف شد." })).toBeVisible();
  await expect(page.getByTestId("cart-total")).toHaveText(/۹۶۰٬۰۰۰/);
});

test("F-08.R8: empty cart suggests a next step", async ({ page }) => {
  await page.goto("/cart");
  await expect(page.getByText("سبد خریدتان خالی است.")).toBeVisible();
  await expect(page.getByRole("link", { name: "دیدن کارها" })).toHaveAttribute("href", "/shop");
});

test("a work that no longer exists is removed with a note", async ({ page }) => {
  await page.goto("/cart");
  await page.evaluate(() => localStorage.setItem("dastineh_cart", JSON.stringify({ state: { lines: [{ id: "gone", qty: 1 }, { id: "bowl", qty: 1 }] }, version: 0 })));
  await page.reload();
  await expect(page.getByText("در دسترس نیست", { exact: false })).toBeVisible();
  await expect(page.getByTestId("cart-total")).toHaveText(/۴۸۰٬۰۰۰/);
});

test("the header shows how many items are in the cart", async ({ page }) => {
  await add(page, "bowl");
  await expect(page.getByRole("link", { name: /سبد خرید/ })).toContainText("۱");
});

test("phone header shows the cart count", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await add(page, "bowl");
  const count = page.getByTestId("cart-count");
  await expect(count).toBeVisible();
  expect((await count.boundingBox())!.height).toBeGreaterThan(16);
});

test("a failed cart refresh offers a retry instead of a blank page", async ({ page }) => {
  await add(page, "bowl");
  let fail = true;
  await page.route("**/cart", (route) => (fail && route.request().method() === "POST" ? route.abort() : route.continue()));
  await page.goto("/cart");
  await expect(page.getByRole("alert").filter({ hasText: "قیمت‌های سبد به‌روز نشد" })).toBeVisible();
  fail = false;
  await page.getByRole("button", { name: "تلاش دوباره" }).click();
  await expect(page.getByTestId("cart-total")).toHaveText(/۴۸۰٬۰۰۰/);
});
