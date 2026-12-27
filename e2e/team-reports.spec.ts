import { expect, test } from "@playwright/test";
import { ADMIN, db, makeTeam, resetAuth, signIn } from "./helpers/auth";

test.beforeEach(async () => {
  await resetAuth();
  const sql = db();
  await sql`delete from reports where work_id = 'cloth'`;
  await sql`update works set hidden_at = null where id = 'cloth'`;
  await sql`insert into reports (work_id, reason, reporter) values ('cloth', 'factory', 'e2e-1')`;
  await sql.end();
});

test("F-18.R4: the team hides a reported work everywhere, then shows it again", async ({ page }) => {
  await signIn(page, "09130000080", { name: "عضو تیم", next: "/shop" });
  await makeTeam("09130000080");
  await page.goto(`${ADMIN}/admin/reports`);
  const row = page.getByRole("row", { name: /رومیزی سوزن‌دوزی بلوچ/ });
  await expect(row).toContainText("کار کارخانه‌ای است، نه دست‌ساز");
  await row.getByRole("button", { name: "پنهان کردن کار" }).click();
  const hidden = page.getByRole("table", { name: "کارهای پنهان" }).getByRole("row", { name: /رومیزی سوزن‌دوزی بلوچ/ });
  await expect(hidden).toBeVisible();
  await page.goto("/search?q=رومیزی");
  await expect(page.locator('a[href^="/works/"]:visible')).toHaveCount(0);
  await page.goto("/works/cloth");
  await expect(page.getByRole("heading", { name: "این صفحه پیدا نشد" })).toBeVisible();
  await page.goto(`${ADMIN}/admin/reports`);
  await page.getByRole("table", { name: "کارهای پنهان" }).getByRole("button", { name: "نمایش دوباره" }).click();
  await expect(page.getByRole("table", { name: "کارهای پنهان" })).toHaveCount(0);
  await page.goto("/works/cloth");
  await expect(page.getByRole("heading", { level: 1, name: "رومیزی سوزن‌دوزی بلوچ" })).toBeVisible();
});

test("dismissing keeps the work public and clears the report", async ({ page }) => {
  await signIn(page, "09130000081", { name: "عضو تیم", next: "/shop" });
  await makeTeam("09130000081");
  await page.goto(`${ADMIN}/admin/reports`);
  const open = page.getByRole("table", { name: "گزارش‌های باز" });
  await open.getByRole("row", { name: /رومیزی سوزن‌دوزی بلوچ/ }).getByRole("button", { name: "بستن گزارش" }).click();
  await expect(open.getByRole("row", { name: /رومیزی سوزن‌دوزی بلوچ/ })).toHaveCount(0);
  // F-21.R18: it moves to the closed reports, where a dismissed report can be reopened.
  const closed = page.getByRole("table", { name: "گزارش‌های بسته‌شده" });
  await closed.getByRole("row", { name: /رومیزی سوزن‌دوزی بلوچ/ }).getByRole("button", { name: /بازگشایی/ }).click();
  await expect(open.getByRole("row", { name: /رومیزی سوزن‌دوزی بلوچ/ })).toBeVisible();
});
