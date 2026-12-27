import { expect, test } from "@playwright/test";
import { db, resetAuth, setKnownCode } from "./helpers/auth";

test.beforeEach(() => resetAuth());
test.afterAll(() => resetAuth());

test("F-11.UC1, R14: from /sell a new artist tells their story, then lands on the first-work screen", async ({ page }) => {
  await page.goto("/sell");
  await page.getByRole("link", { name: "فروش را شروع کنید" }).click();
  await expect(page).toHaveURL(/\/sign-in\?next=%2Fdashboard%2Fworks%2Fnew&side=artist/);
  await expect(page.locator('[data-variant="artist"]:visible')).toHaveCount(1);
  await page.getByLabel("شماره‌ی موبایل", { exact: true }).filter({ visible: true }).fill("09130000010");
  await page.getByRole("button", { name: "دریافت کد" }).click();
  await page.getByLabel("کد تأیید").waitFor();
  await setKnownCode("09130000010");
  await page.getByLabel("کد تأیید").fill("12345");
  await page.getByRole("button", { name: "ورود", exact: true }).click();
  await page.getByLabel("نام شما").fill("نرگس");
  await page.getByRole("button", { name: "ساختن حساب" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "از هنرتان بگویید" })).toBeVisible();
  await expect(page.locator("main blockquote:visible")).toHaveCount(0);
  await page.getByRole("button", { name: "ذخیره و ادامه" }).click();
  await expect(page.getByText("چند جمله درباره‌ی کارتان بنویسید.")).toBeVisible();
  await page.getByLabel("هنر شما").fill("گلیم‌باف");
  await page.getByLabel("داستان کارتان").fill("گلیم را روی دار افقی می‌بافم.\n\nپشمش را خودم رنگ می‌کنم.");
  await page.getByRole("button", { name: "ذخیره و ادامه" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "اولین کارتان را بگذارید" })).toBeVisible();
  await expect(page.getByRole("status").filter({ hasText: "معرفی‌تان ذخیره شد." })).toBeVisible();
  // Never sent back once the story exists.
  await page.goto("/dashboard/works/new");
  await expect(page.getByRole("heading", { level: 1, name: "اولین کارتان را بگذارید" })).toBeVisible();
  const sql = db();
  const [row] = await sql`select a.name, a.craft, a.bio from artists a join users u on u.id = a.user_id where u.phone = '09130000010'`;
  await sql.end();
  expect(row).toMatchObject({ name: "نرگس", craft: "گلیم‌باف", bio: "گلیم را روی دار افقی می‌بافم.\n\nپشمش را خودم رنگ می‌کنم." });
});
