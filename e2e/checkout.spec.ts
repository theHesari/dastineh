import { expect, test, type Page } from "@playwright/test";
import { resetAuth, signIn } from "./helpers/auth";

test.beforeEach(() => resetAuth());
test.afterAll(() => resetAuth());

const addBowl = async (page: Page) => {
  await page.goto("/works/bowl");
  await page.getByRole("button", { name: "افزودن به سبد" }).click();
  await expect(page.getByTestId("in-basket")).toBeVisible();
};

const fillAddress = async (page: Page, who: string, city: string) => {
  await page.getByRole("textbox", { name: "نام گیرنده" }).fill(who);
  await page.getByLabel("شماره‌ی موبایل گیرنده").fill("۰۹۱۲ ۱۲۳ ۴۵۶۷");
  await page.getByRole("combobox", { name: "استان" }).selectOption("تهران");
  await page.getByRole("textbox", { name: "شهر" }).fill(city);
  await page.getByLabel("نشانی کامل").fill("خیابان ولیعصر، کوچه‌ی بهار، پلاک ۱۲");
  await page.getByRole("textbox", { name: "کد پستی" }).fill("۱۲۳۴۵۶۷۸۹۰");
  await page.getByRole("button", { name: "ذخیره‌ی نشانی" }).click();
};

test("F-09.UC1: signed-out buyer signs in, adds two addresses, picks one, confirms, and the cart stays intact", async ({ page }) => {
  await addBowl(page);
  await page.goto("/cart");
  await page.getByRole("link", { name: "ادامه‌ی خرید" }).click();
  await expect(page).toHaveURL(/\/sign-in\?next=%2Fcheckout/);
  await signIn(page, "09130000070", { name: "سارا", next: "/checkout" });
  await expect(page).toHaveURL(/\/checkout$/);
  await expect(page.getByRole("button", { name: "پرداخت" })).toBeDisabled();

  await page.getByRole("textbox", { name: "کد پستی" }).fill("123");
  await page.getByRole("button", { name: "ذخیره‌ی نشانی" }).click();
  await expect(page.getByText("کد پستی باید ۱۰ رقم باشد.")).toBeVisible();
  await expect(page.getByText("نام گیرنده را بنویسید.")).toBeVisible();

  await fillAddress(page, "سارا محمدی", "تهران");
  await expect(page.getByRole("status").filter({ hasText: "نشانی ذخیره شد." })).toBeVisible();
  await page.getByRole("button", { name: "افزودن نشانی تازه" }).click();
  await fillAddress(page, "مادر سارا", "شمیران");
  await expect(page.getByRole("radio")).toHaveCount(2);
  await expect(page.getByRole("radio", { name: /مادر سارا/ })).toBeChecked();
  await page.getByRole("radio", { name: /سارا محمدی/ }).check();

  await expect(page.getByTestId("checkout-total")).toHaveText(/۴۸۰٬۰۰۰/);
  await page.getByRole("button", { name: "پرداخت" }).click();
  const dialog = page.getByRole("alertdialog", { name: "برویم سراغ پرداخت؟" });
  await expect(dialog).toContainText("سارا محمدی");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(page).toHaveURL(/\/checkout$/);
  await page.getByRole("button", { name: "پرداخت" }).click();
  await dialog.getByRole("button", { name: "پرداخت" }).click();
  await expect(page.getByRole("heading", { name: "پرداخت آنلاین هنوز فعال نیست" })).toBeVisible();
  await page.getByRole("link", { name: "بازگشت به سبد" }).click();
  await expect(page.getByRole("link", { name: "کاسه‌ی سفالی لعاب‌دار" })).toBeVisible();
  // F-09.R12, F-12.R21: the order was recorded and the buyer finds it in «حساب من».
  await page.goto("/dashboard");
  const orders = page.getByRole("region", { name: "سفارش‌های من" });
  await expect(orders).toContainText("در انتظار پرداخت");
  await expect(orders).toContainText("کاسه‌ی سفالی لعاب‌دار");
});

test("deleting an address asks first and shows a toast", async ({ page }) => {
  await addBowl(page);
  await signIn(page, "09130000071", { name: "رضا", next: "/checkout" });
  await fillAddress(page, "رضا کریمی", "شیراز");
  await expect(page.getByRole("radio")).toHaveCount(1);
  await page.getByRole("button", { name: "حذف نشانی رضا کریمی" }).click();
  await page.getByRole("alertdialog").getByRole("button", { name: "انصراف" }).click();
  await expect(page.getByRole("radio")).toHaveCount(1);
  await page.getByRole("button", { name: "حذف نشانی رضا کریمی" }).click();
  await page.getByRole("alertdialog").getByRole("button", { name: "حذف" }).click();
  await expect(page.getByRole("status").filter({ hasText: "نشانی حذف شد." })).toBeVisible();
  await expect(page.getByRole("radio")).toHaveCount(0);
  await expect(page.getByRole("textbox", { name: "نام گیرنده" })).toBeVisible();
});

test("checkout with an empty basket shows the empty state", async ({ page }) => {
  await signIn(page, "09130000072", { name: "مینا", next: "/checkout" });
  await expect(page.getByText("سبد خریدتان خالی است.")).toBeVisible();
});
