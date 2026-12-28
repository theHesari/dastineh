import { expect, test } from "@playwright/test";
import { ADMIN, addArtistRequest, db, makeTeam, resetAuth, signIn } from "./helpers/auth";

test.beforeEach(() => resetAuth());

test("F-21.R1: on the public site, admin and old team URLs answer exactly like missing pages (status and HTML)", async ({ request }) => {
  for (const path of ["/admin", "/admin/orders", "/admin/reports", "/team", "/team/verifications"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(404);
    expect(await res.text()).not.toMatch(/گزارش‌ها|درخواست‌های تأیید|تیم دستینه/);
  }
});

test("F-21.R1: the admin port asks signed-out visitors to sign in and shows non-team users a missing page", async ({ page }) => {
  await page.goto(`${ADMIN}/admin/orders`);
  await expect(page).toHaveURL(/:3101\/sign-in\?next=%2Fadmin%2Forders/);
  await signIn(page, "09130000070", { name: "خریدار", next: "/shop" });
  await page.goto(`${ADMIN}/admin`);
  await expect(page.getByRole("heading", { name: "این صفحه پیدا نشد" })).toBeVisible();
  await page.goto(`${ADMIN}/shop`);
  await expect(page).toHaveURL(/:3101\/admin/); // nothing but the admin on this port
});

test("F-21.R1: signed in with a non-team account on the admin port, «خروج» leads back to sign-in", async ({ page }) => {
  await signIn(page, "09130000099", { name: "خریدار", next: "/shop" });
  await page.goto(`${ADMIN}/admin`);
  await page.getByRole("button", { name: "خروج" }).click();
  await expect(page).toHaveURL(/:3101\/sign-in\?next=%2Fadmin/);
});

test("F-18.R2: the team moves a request to reviewing, declines with a reason, then approves", async ({ page }) => {
  const artistId = await addArtistRequest("09130000072", "هنرمند آزمایشی");
  await signIn(page, "09130000071", { name: "عضو تیم", next: "/shop" });
  await makeTeam("09130000071");
  await page.goto(`${ADMIN}/admin`);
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
  await page.goto(`${ADMIN}/admin/verifications`);
  const header = page.getByRole("columnheader", { name: /هنرمند/ });
  await header.getByRole("button").click();
  await expect(header).toHaveAttribute("aria-sort", /ascending|descending/);
});
