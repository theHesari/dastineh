import { expect, test, type Page } from "@playwright/test";
import sharp from "sharp";
import { db, resetAuth, signIn } from "./helpers/auth";

test.beforeEach(() => resetAuth());
test.afterAll(() => resetAuth());

const png = (background = "#2b3a67") => sharp({ create: { width: 64, height: 80, channels: 3, background } }).png().toBuffer();
const main = (page: Page) => page.locator("main:visible");

async function publish(page: Page, title: string) {
  await page.goto("/dashboard/works/new");
  await page.getByLabel("عکس کار").setInputFiles({ name: "a.png", mimeType: "image/png", buffer: await png() });
  await page.getByLabel("عنوان").fill(title);
  await page.getByLabel("قیمت (تومان)").fill("320000");
  await page.getByLabel("نوع کار").selectOption("kitchen");
  await page.getByRole("button", { name: "انتشار" }).click();
  await expect(page.getByText("کارتان منتشر شد.")).toBeVisible();
}

test("F-12.R23: the artist edits name, photo, craft and story — twice in a row — and buyers see the new name", async ({ page }) => {
  await signIn(page, "09130000070", { name: "نرگس", next: "/dashboard/works/new" });
  await page.goto("/dashboard");
  for (const [n, name] of [[1, "نرگس بهرامی"], [2, "نرگس بهرامیان"]] as const) {
    // The second round once bounced straight back to «حساب من»: the kept page re-ran its «saved» effect.
    await main(page).getByRole("link", { name: "ویرایش معرفی" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "ویرایش معرفی" })).toBeVisible();
    await expect(main(page).getByLabel("نام", { exact: true })).toHaveValue(n === 1 ? "نرگس" : "نرگس بهرامی");
    await main(page).getByLabel("نام", { exact: true }).fill(name);
    await main(page).getByLabel("شهر").fill("همدان");
    await main(page).getByLabel("داستان کارتان").fill(`داستان شماره‌ی ${n}`);
    if (n === 1) await main(page).getByLabel("عکس شما یا کارگاهتان").setInputFiles({ name: "me.png", mimeType: "image/png", buffer: await png("#a8362a") });
    await main(page).getByRole("button", { name: "ذخیره‌ی معرفی" }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByRole("status").filter({ hasText: "معرفی‌تان ذخیره شد." }).first()).toBeVisible();
    await expect(main(page).getByRole("heading", { level: 1, name })).toBeVisible();
    await expect(main(page).getByRole("region", { name: "درباره‌ی من" })).toContainText(`داستان شماره‌ی ${n}`);
  }
  await expect(main(page).locator("header img")).toHaveCount(1);
  const sql = db();
  const [row] = await sql`select u.name uname, a.name aname, a.city, a.photo_url, a.id from users u join artists a on a.user_id = u.id where u.phone = '09130000070'`;
  await sql.end();
  expect(row).toMatchObject({ uname: "نرگس بهرامیان", aname: "نرگس بهرامیان", city: "همدان" });
  expect(row.photo_url).toMatch(/^\/media\/[0-9a-f-]+\.webp$/);
  await page.goto(`/artists/${row.id}`);
  await expect(page.getByRole("heading", { level: 1, name: "نرگس بهرامیان" })).toBeVisible();
});

test("F-12.R24: the artist edits a work (prefilled, photo kept) and removes another after a confirm", async ({ page }) => {
  await signIn(page, "09130000071", { name: "کاوه", next: "/dashboard/works/new" });
  await publish(page, "کاسه‌ی آبی");
  await publish(page, "بشقاب قرمز");
  await main(page).getByRole("link", { name: "ویرایش کاسه‌ی آبی" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "ویرایش کار" })).toBeVisible();
  await expect(main(page).getByLabel("عنوان")).toHaveValue("کاسه‌ی آبی");
  await expect(main(page).getByLabel("نوع کار")).toHaveValue("kitchen");
  await main(page).getByLabel("عنوان").fill("کاسه‌ی فیروزه‌ای");
  await main(page).getByLabel("قیمت (تومان)").fill("۴۵۰۰۰۰");
  await main(page).getByLabel("موجودی (تعداد)").fill("3"); // the details are open: the work already has a stock
  await main(page).getByRole("button", { name: "ذخیره‌ی تغییرات" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("status").filter({ hasText: "تغییرات کارتان ذخیره شد." })).toBeVisible();
  await expect(main(page).getByText("کاسه‌ی فیروزه‌ای")).toBeVisible();
  // The product page: the new title and price, the photo kept, and «ویرایش این کار» for its artist.
  await main(page).getByRole("link", { name: /^کاسه‌ی فیروزه‌ای/ }).first().click();
  await expect(page.getByRole("heading", { level: 1, name: "کاسه‌ی فیروزه‌ای" })).toBeVisible();
  await expect(page.locator("article img:not([aria-hidden])")).toHaveAttribute("src", /media/);
  await expect(main(page).getByText("۴۵۰٬۰۰۰")).toBeVisible();
  await expect(main(page).getByRole("link", { name: "ویرایش این کار" })).toBeVisible();
  // Remove the other work.
  await page.goto("/dashboard");
  await main(page).getByRole("link", { name: "ویرایش بشقاب قرمز" }).click();
  await expect(main(page).getByLabel("عنوان")).toHaveValue("بشقاب قرمز");
  const url = page.url();
  await main(page).getByRole("button", { name: "حذف این کار" }).click();
  await page.getByRole("alertdialog").getByRole("button", { name: "انصراف" }).click(); // asked first; nothing happens on cancel
  await expect(page).toHaveURL(url);
  await main(page).getByRole("button", { name: "حذف این کار" }).click();
  await page.getByRole("alertdialog").getByRole("button", { name: "بله، حذف شود" }).click();
  await expect(page.getByRole("status").filter({ hasText: "کار حذف شد." })).toBeVisible();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(main(page).getByText("بشقاب قرمز")).toHaveCount(0);
  await page.goto("/search?q=بشقاب قرمز");
  await expect(page.locator('a[href^="/works/"]:visible')).toHaveCount(0);
  const sql = db();
  const [w] = await sql`select id, removed_at from works where title = 'بشقاب قرمز'`;
  await sql.end();
  expect(w.removed_at).not.toBeNull(); // kept for order lines (F-12.R24), never shown
  expect((await page.goto(`/works/${w.id}`))?.status()).toBe(404);
  await page.goto(`/dashboard/works/${w.id}/edit`);
  await expect(page.getByRole("heading", { name: "این صفحه پیدا نشد" })).toBeVisible();
});

test("F-12.R24: another artist's work cannot be edited — its edit page is «not found» and its page has no «ویرایش»", async ({ page }) => {
  await signIn(page, "09130000072", { name: "سارا", next: "/dashboard/works/new" });
  await page.goto("/dashboard/works/bowl/edit");
  await expect(page.getByRole("heading", { name: "این صفحه پیدا نشد" })).toBeVisible();
  await expect(page.getByLabel("عنوان")).toHaveCount(0);
  await page.goto("/works/bowl");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: "ویرایش این کار" })).toHaveCount(0);
});

test("F-12.R23: a buyer edits their name from «حساب من»", async ({ page }) => {
  await signIn(page, "09130000073", { name: "علی", next: "/dashboard" });
  await main(page).getByRole("link", { name: "ویرایش نام" }).click();
  await expect(page.getByLabel("نام", { exact: true })).toHaveValue("علی");
  await page.getByLabel("نام", { exact: true }).fill(" ");
  await page.getByRole("button", { name: "ذخیره‌ی نام" }).click();
  await expect(page.getByText("نامتان را بنویسید.")).toBeVisible();
  await page.getByLabel("نام", { exact: true }).fill("علی رضایی");
  await page.getByRole("button", { name: "ذخیره‌ی نام" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("status").filter({ hasText: "نامتان ذخیره شد." })).toBeVisible();
  await expect(main(page).getByRole("heading", { level: 1, name: "علی رضایی" })).toBeVisible();
});
