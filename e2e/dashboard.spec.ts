import { expect, test } from "@playwright/test";
import sharp from "sharp";
import { db, resetAuth, signIn } from "./helpers/auth";

test.beforeEach(() => resetAuth());
test.afterAll(() => resetAuth());

test("F-12: an artist sees their works, adds one, gets a success note, and can sign out", async ({ page }) => {
  await signIn(page, "09130000030", { name: "نرگس", next: "/dashboard/works/new" });
  await page.goto("/dashboard");
  await expect(page.getByText("هنوز کاری منتشر نکرده‌اید.")).toBeVisible();
  await page.getByRole("link", { name: "کار تازه بگذارید" }).click();
  const png = await sharp({ create: { width: 40, height: 50, channels: 3, background: "#a8362a" } }).png().toBuffer();
  await page.getByLabel("عکس کار").setInputFiles({ name: "a.png", mimeType: "image/png", buffer: png });
  await page.getByLabel("عنوان").fill("بشقاب لعابی");
  await page.getByLabel("قیمت (تومان)").fill("320000");
  await page.getByLabel("نوع کار").selectOption("kitchen");
  await page.getByRole("button", { name: "انتشار" }).click();
  await expect(page.getByRole("status").filter({ hasText: "کارتان منتشر شد." })).toBeVisible();
  await expect(page.locator('a[href^="/works/"]:visible')).toHaveCount(1);
  await expect(page.locator('[data-variant="primary"]:visible')).toHaveCount(0);
  await page.getByRole("button", { name: "خروج" }).click();
  await page.waitForURL((url) => url.pathname !== "/dashboard");
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/sign-in/);
});

test("a signed-in buyer without an artist profile is pointed to /sell", async ({ page }) => {
  await signIn(page, "09130000031", { name: "علی", next: "/dashboard" });
  await expect(page.getByRole("link", { name: "فروش در دستینه" })).toHaveAttribute("href", "/go/sell"); // the band at the end of the buyer's «حساب من» (F-12.R20)
});

test("F-12.R11, F-07.R11: the artist edits their story from the dashboard; buyers read it on the artist page", async ({ page }) => {
  await signIn(page, "09130000032", { name: "لیلا", next: "/dashboard/works/new" });
  await page.goto("/dashboard");
  const panel = page.getByRole("region", { name: "درباره‌ی من" });
  await expect(panel).toContainText("کاسه و بشقاب سفالی می‌سازم");
  await panel.getByRole("link", { name: "ویرایش معرفی" }).click();
  await expect(page.getByLabel("هنر شما")).toHaveValue("سفالگر");
  await page.getByLabel("داستان کارتان").fill("سفال لعابی می‌سازم.\n\nکارگاهم در همدان است.");
  await page.getByRole("button", { name: "ذخیره‌ی معرفی" }).click();
  await expect(page).toHaveURL(/\/dashboard\/works\/new$/); // no works yet, so it leads on to the first work
  const sql = db();
  const [a] = await sql`select a.id from artists a join users u on u.id = a.user_id where u.phone = '09130000032'`;
  await sql.end();
  await page.goto(`/artists/${a.id}`);
  const about = page.getByRole("region", { name: "درباره‌ی لیلا" });
  await expect(about).toContainText("کارگاهم در همدان است.");
});
