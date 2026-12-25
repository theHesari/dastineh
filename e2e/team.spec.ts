import { expect, test } from "@playwright/test";
import { addArtistRequest, db, makeTeam, resetAuth, signIn } from "./helpers/auth";

test.beforeEach(() => resetAuth());

test("F-18.R9: team URLs answer exactly like missing pages (status and HTML)", async ({ request }) => {
  for (const path of ["/team", "/team/reports", "/team/verifications", "/team/occasions"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(404);
    expect(await res.text()).not.toMatch(/گزارش‌ها|درخواست‌های تأیید|تیم دستینه/);
  }
});

test("F-18.R9: /team looks like it doesn't exist to signed-out visitors and non-team users", async ({ page }) => {
  await page.goto("/team");
  await expect(page.getByRole("heading", { name: "این صفحه پیدا نشد" })).toBeVisible();
  await signIn(page, "09130000070", { name: "خریدار", next: "/team/verifications" });
  await expect(page.getByRole("heading", { name: "این صفحه پیدا نشد" })).toBeVisible();
});

test("F-18.R2: the team moves a request to reviewing, declines with a reason, then approves", async ({ page }) => {
  const artistId = await addArtistRequest("09130000072", "هنرمند آزمایشی");
  await signIn(page, "09130000071", { name: "عضو تیم", next: "/shop" });
  await makeTeam("09130000071");
  await page.goto("/team");
  await page.getByRole("link", { name: "درخواست‌های تأیید" }).click();
  const row = page.getByRole("row", { name: /هنرمند آزمایشی/ });
  await expect(row).toContainText("در انتظار دریافت نمونه");
  await row.getByRole("button", { name: "ثبت دریافت نمونه" }).click();
  await expect(row).toContainText("در حال بررسی");
  await row.getByLabel("دلیل (به هنرمند نشان داده می‌شود)").fill("نمونه با عکس‌ها یکی نبود.");
  await row.getByRole("button", { name: "عدم تأیید" }).click();
  await expect(row).toContainText("نمونه با عکس‌ها یکی نبود.");
  await row.getByRole("button", { name: /^تأیید —/ }).click();
  await expect(row).toContainText("تأیید شد");
  const sql = db();
  const [a] = await sql`select verified from artists where id = ${artistId}`;
  await sql.end();
  expect(a.verified).toBe(true);
  await expect(page.locator('[data-variant="primary"], [data-variant="artist"]')).toHaveCount(0);
});

test("the verification table sorts by artist name", async ({ page }) => {
  await addArtistRequest("09130000073", "الف");
  await addArtistRequest("09130000074", "ی");
  await signIn(page, "09130000071", { name: "عضو تیم", next: "/shop" });
  await makeTeam("09130000071");
  await page.goto("/team/verifications");
  const header = page.getByRole("columnheader", { name: /هنرمند/ });
  await header.getByRole("button").click();
  await expect(header).toHaveAttribute("aria-sort", /ascending|descending/);
});
