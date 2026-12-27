import { expect, test } from "@playwright/test";
import { ADMIN, db, makeTeam, resetAuth, signIn } from "./helpers/auth";

const restore = async () => {
  const sql = db();
  await sql`update occasions set name = 'یلدا', active = true, position = 0 where slug = 'yalda'`;
  await sql`update occasions set active = true, position = 1 where slug = 'nowruz'`;
  await sql`update occasions set active = true, position = 2 where slug = 'gift'`;
  await sql`update works set featured_at = null`;
  await sql.end();
};
test.beforeEach(async () => { await resetAuth(); await restore(); });
test.afterAll(restore);

test("F-18.R5–R6: the team renames and switches off occasions and features a work", async ({ page }) => {
  await signIn(page, "09130000090", { name: "عضو تیم", next: "/shop" });
  await makeTeam("09130000090");
  await page.goto(`${ADMIN}/admin/occasions`);
  const yalda = page.getByRole("row", { name: /yalda/ });
  await yalda.getByLabel("نام").fill("شب یلدا");
  await yalda.getByRole("button", { name: "ذخیره" }).click();
  await expect(page.getByRole("row", { name: /yalda/ }).getByLabel("نام")).toHaveValue("شب یلدا");
  await page.getByRole("row", { name: /gift/ }).getByRole("button", { name: /^غیرفعال کردن/ }).click();
  await expect(page.getByRole("row", { name: /gift/ }).getByRole("button", { name: /^فعال کردن/ })).toBeVisible();
  await page.getByRole("row", { name: /رومیزی سوزن‌دوزی بلوچ/ }).getByRole("button", { name: "افزودن به پیشنهادها" }).click();
  await expect(page.getByRole("row", { name: /رومیزی سوزن‌دوزی بلوچ/ }).getByRole("button", { name: "حذف از پیشنهادها" })).toBeVisible();
  await page.goto("/shop");
  await expect(page.getByRole("link", { name: "شب یلدا" }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "هدیه", exact: true })).toHaveCount(0);
  await expect(page.locator('#works a[href^="/works/"]:visible').first()).toHaveAttribute("href", "/works/cloth"); // the fresh-works section
});
