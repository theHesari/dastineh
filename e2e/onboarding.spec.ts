import { expect, test } from "@playwright/test";
import { db, resetAuth, setKnownCode } from "./helpers/auth";

test.beforeEach(() => resetAuth());
test.afterAll(() => resetAuth());

test("F-11.UC1: from /sell a new artist lands on the first-work screen with no other step", async ({ page }) => {
  await page.goto("/sell");
  await page.getByRole("link", { name: "فروش را شروع کنید" }).click();
  await expect(page).toHaveURL(/\/sign-in\?next=%2Fdashboard%2Fworks%2Fnew&side=artist/);
  await expect(page.locator('[data-variant="artist"]:visible')).toHaveCount(1);
  await page.getByLabel("شماره‌ی موبایل").fill("09130000010");
  await page.getByRole("button", { name: "دریافت کد" }).click();
  await page.getByLabel("کد تأیید").waitFor();
  await setKnownCode("09130000010");
  await page.getByLabel("کد تأیید").fill("12345");
  await page.getByRole("button", { name: "ورود", exact: true }).click();
  await page.getByLabel("نام شما").fill("نرگس");
  await page.getByRole("button", { name: "ورود", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "اولین کارتان را بگذارید" })).toBeVisible();
  const sql = db();
  const [row] = await sql`select a.name from artists a join users u on u.id = a.user_id where u.phone = '09130000010'`;
  await sql.end();
  expect(row?.name).toBe("نرگس");
});
