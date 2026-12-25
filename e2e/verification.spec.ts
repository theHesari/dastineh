import { expect, test } from "@playwright/test";
import { db, resetAuth, signIn } from "./helpers/auth";

test.beforeEach(() => resetAuth());

test("F-13: an artist requests verification and sees exactly one status", async ({ page }) => {
  await signIn(page, "09130000060", { name: "نرگس", next: "/dashboard/works/new" });
  await page.goto("/dashboard");
  await page.getByRole("button", { name: "درخواست تأیید" }).click();
  await expect(page.getByText("در انتظار دریافت نمونه")).toBeVisible();
  await expect(page.getByRole("button", { name: "درخواست تأیید" })).toHaveCount(0);
  const sql = db();
  await sql`update verifications set status = 'declined', reason = 'نمونه به دستمان نرسید.'
    where artist_id = (select a.id from artists a join users u on u.id = a.user_id where u.phone = '09130000060')`;
  await sql.end();
  await page.reload();
  await expect(page.getByText("نمونه به دستمان نرسید.")).toBeVisible();
  await expect(page.getByRole("button", { name: "درخواست دوباره" })).toBeVisible();
});
