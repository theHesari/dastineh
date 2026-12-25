import { expect, test } from "@playwright/test";
import postgres from "postgres";

test("F-15.UC1: report a listing in one step, once", async ({ page }) => {
  const sql = postgres(process.env.DATABASE_URL_TEST ?? "postgres://localhost/dastineh_test");
  await sql`delete from reports where work_id = 'earring'`;
  await page.goto("/works/earring");
  await page.getByText("این کار دست‌ساز نیست؟ گزارش بدهید").click();
  await page.getByRole("radio").first().check();
  const send = page.getByRole("button", { name: "فرستادن گزارش" });
  await send.dblclick();
  await expect(page.getByRole("status").filter({ hasText: "گزارش شما رسید" })).toBeVisible();
  const [{ n }] = await sql`select count(*)::int n from reports where work_id = 'earring'`;
  expect(n).toBe(1);
  await sql.end();
});
