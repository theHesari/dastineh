import { expect, test } from "@playwright/test";
import { ADMIN, db, makeTeam, resetAuth, signIn } from "./helpers/auth";

test.beforeEach(async () => {
  await resetAuth();
  const sql = db();
  await sql`delete from wishes`;
  await sql`insert into wishes (kind, body, phone, requester) values ('question', 'قلمدان نقاشی‌شده', '09121234567', 'e2e-w')`;
  await sql.end();
});

test("F-18.R17, F-21.R17: the team reads a message, closes it with a note, and finds it under «بسته‌شده»", async ({ page }) => {
  await signIn(page, "09130000085", { name: "عضو تیم", next: "/shop" });
  await makeTeam("09130000085");
  await page.goto(`${ADMIN}/admin/messages`);
  const row = page.getByRole("row").filter({ hasText: "قلمدان نقاشی‌شده" });
  await expect(row).toContainText("۰۹۱۲۱۲۳۴۵۶۷");
  await expect(row).toContainText("سؤال هنرمند");
  await row.getByLabel(/یادداشت پاسخ/).fill("تماس گرفتیم؛ قلمدان سفارشی ساخته می‌شود.");
  await row.getByRole("button", { name: /ثبت و بستن/ }).click();
  await expect(page.getByRole("row").filter({ hasText: "قلمدان نقاشی‌شده" })).toHaveCount(0);
  await page.getByRole("link", { name: "بسته‌شده" }).click();
  await expect(page.getByRole("row").filter({ hasText: "قلمدان نقاشی‌شده" })).toContainText("تماس گرفتیم");
});
