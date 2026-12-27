import { expect, test, type Page } from "@playwright/test";
import sharp from "sharp";
import { ADMIN, clearCodes, makeTeam, resetAuth, setKnownCode, signIn, tellStory } from "./helpers/auth";

// Works created here must not leak into other specs' search results.
test.afterAll(() => resetAuth());

// A full page load would wipe this marker; client-side navigation keeps it.
const mark = (page: Page) => page.evaluate(() => ((window as unknown as { __alive: boolean }).__alive = true));
const stillAlive = async (page: Page, step: string) =>
  expect(await page.evaluate(() => (window as unknown as { __alive?: boolean }).__alive), step).toBe(true);

test("buyer journey never reloads the page", async ({ page }) => {
  await page.goto("/");
  await mark(page);
  await page.getByRole("link", { name: "کارها را ببینید" }).click();
  await expect(page).toHaveURL(/\/shop$/);
  await stillAlive(page, "chooser door");
  await page.getByRole("link", { name: "یلدا" }).first().click();
  await expect(page).toHaveURL(/\/occasions\/yalda$/);
  await stillAlive(page, "occasion chip");
  await page.goto("/search?occasion=yalda");
  await mark(page);
  await page.getByRole("searchbox").fill("کاسه");
  await page.getByRole("searchbox").press("Enter");
  await expect(page).toHaveURL(/q=/);
  await stillAlive(page, "search submit");
  await page.getByLabel("قیمت (تومان) از").fill("100000");
  await page.getByRole("button", { name: "اعمال فیلترها" }).click();
  await expect(page).toHaveURL(/min=100000/);
  await stillAlive(page, "price filter");
  await page.locator('a[href^="/works/"]:visible').first().click();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await stillAlive(page, "product card");
  await page.getByRole("button", { name: "افزودن به سبد" }).click();
  await page.getByRole("link", { name: "دیدن سبد" }).click();
  await expect(page).toHaveURL(/\/cart$/);
  await stillAlive(page, "view cart");
  await page.getByRole("button", { name: /^یکی بیشتر از/ }).click();
  await page.getByRole("link", { name: "ادامه‌ی خرید" }).click();
  await expect(page).toHaveURL(/sign-in\?next=%2Fcheckout/);
  await stillAlive(page, "continue to sign-in");
  await page.getByLabel("شماره‌ی موبایل", { exact: true }).filter({ visible: true }).fill("09130000080");
  await clearCodes();
  await page.getByRole("button", { name: "دریافت کد" }).click();
  await page.getByLabel("کد تأیید").waitFor();
  await setKnownCode("09130000080");
  await page.getByLabel("کد تأیید").fill("12345");
  await page.getByRole("button", { name: "ورود", exact: true }).click();
  await page.getByLabel("نام شما").fill("سارا");
  await page.getByRole("button", { name: "ساختن حساب" }).click();
  await expect(page).toHaveURL(/\/checkout$/);
  await page.getByRole("textbox", { name: "نام گیرنده" }).fill("سارا محمدی");
  await page.getByLabel("شماره‌ی موبایل گیرنده").fill("09121234567");
  await page.getByRole("combobox", { name: "استان" }).selectOption("تهران");
  await page.getByRole("textbox", { name: "شهر" }).fill("تهران");
  await page.getByLabel("نشانی کامل").fill("خیابان ولیعصر، پلاک ۱۲");
  await page.getByRole("textbox", { name: "کد پستی" }).fill("1234567890");
  await page.getByRole("button", { name: "ذخیره‌ی نشانی" }).click();
  await page.getByRole("button", { name: "پرداخت" }).click();
  await page.getByRole("alertdialog").getByRole("button", { name: "پرداخت" }).click();
  await expect(page).toHaveURL(/checkout\/unavailable/);
  await stillAlive(page, "address and pay");
  await page.getByRole("link", { name: "بازگشت به سبد" }).click();
  await expect(page).toHaveURL(/\/cart$/);
  await stillAlive(page, "cart and checkout");
  await page.getByRole("link", { name: /دستینه/ }).first().click();
  await stillAlive(page, "logo");
});

test("artist journey never reloads the page", async ({ page }) => {
  await resetAuth();
  await page.goto("/sell");
  await mark(page);
  await page.getByRole("link", { name: "فروش را شروع کنید" }).click();
  await expect(page).toHaveURL(/\/sign-in/);
  // /sell has its own mobile field (the question box) and stays on screen until sign-in has rendered.
  await expect(page.getByRole("heading", { level: 1, name: "ورود" })).toBeVisible();
  await page.getByLabel("شماره‌ی موبایل", { exact: true }).filter({ visible: true }).fill("09130000050");
  await clearCodes();
  await page.getByRole("button", { name: "دریافت کد" }).click();
  await page.getByLabel("کد تأیید").waitFor();
  await setKnownCode("09130000050");
  await page.getByLabel("کد تأیید").fill("12345");
  await page.getByRole("button", { name: "ورود", exact: true }).click();
  await page.getByLabel("نام شما").fill("نرگس");
  await page.getByRole("button", { name: "ساختن حساب" }).click();
  await page.waitForURL(/\/dashboard\/about/);
  await tellStory(page);
  await expect(page.getByRole("heading", { name: "اولین کارتان را بگذارید" })).toBeVisible({ timeout: 15_000 });
  await stillAlive(page, "sign-in");
  const png = await sharp({ create: { width: 40, height: 50, channels: 3, background: "#2b3a67" } }).png().toBuffer();
  await page.getByLabel("عکس کار").setInputFiles({ name: "a.png", mimeType: "image/png", buffer: png });
  await page.getByLabel("عنوان").fill("کاسه‌ی آبی");
  await page.getByLabel("قیمت (تومان)").fill("200000");
  await page.getByLabel("نوع کار").selectOption("kitchen");
  await page.getByRole("button", { name: "انتشار" }).click();
  await expect(page.getByText("کارتان منتشر شد.")).toBeVisible(); // the note shows once; the address drops ?published (F-12.R15)
  await stillAlive(page, "publish");
  await page.getByRole("button", { name: "خروج" }).click();
  await page.waitForURL((u) => u.pathname !== "/dashboard");
  await stillAlive(page, "sign-out");
});

test("team actions never reload the page", async ({ page }) => {
  await resetAuth();
  await signIn(page, "09130000051", { name: "عضو تیم", next: "/shop" });
  await makeTeam("09130000051");
  await page.goto(`${ADMIN}/admin`);
  await mark(page);
  await page.getByRole("link", { name: "مناسبت‌ها و پیشنهادها" }).click();
  await page.getByRole("row", { name: /رومیزی سوزن‌دوزی بلوچ/ }).getByRole("button", { name: "افزودن به پیشنهادها" }).click();
  await expect(page.getByRole("row", { name: /رومیزی سوزن‌دوزی بلوچ/ }).getByRole("button", { name: "حذف از پیشنهادها" })).toBeVisible();
  await page.getByRole("row", { name: /رومیزی سوزن‌دوزی بلوچ/ }).getByRole("button", { name: "حذف از پیشنهادها" }).click();
  await expect(page.getByRole("row", { name: /رومیزی سوزن‌دوزی بلوچ/ }).getByRole("button", { name: "افزودن به پیشنهادها" })).toBeVisible();
  await stillAlive(page, "team feature toggle");
});
