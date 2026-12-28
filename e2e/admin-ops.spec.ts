import { expect, test, type Page } from "@playwright/test";
import { ADMIN, db, makeTeam, resetAuth, signIn } from "./helpers/auth";

test.beforeEach(() => resetAuth());

async function asTeam(page: Page) {
  await signIn(page, "09130000096", { name: "مدیر دوم", next: "/shop" });
  await makeTeam("09130000096");
}

test("F-21.R13–R14: an order's page shows buyer, lines, commission and history; an artist's page shows earnings and plans", async ({ page }) => {
  const sql = db();
  const [o] = await sql`select o.id from orders o where o.status = 'delivered' order by o.id limit 1`;
  await sql.end();
  await asTeam(page);
  await page.goto(`${ADMIN}/admin/orders`);
  await page.getByRole("link", { name: String(o.id).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]), exact: true }).click();
  await expect(page.getByRole("heading", { level: 2, name: "اقلام" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "تاریخچه" })).toBeVisible();
  await expect(page.locator("ol li")).toHaveCount(4); // awaiting → paid → shipped → delivered
  await page.goto(`${ADMIN}/admin/artists/narges`);
  for (const label of ["فروش (تومان)", "کارمزد (تومان)", "اشتراک (تومان)", "خالص پرداختی به هنرمند (تومان)"]) await expect(page.locator("dl dt", { hasText: label })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "طرح‌ها" })).toBeVisible();
});

test("F-21.R16, R12: the team adds a member by mobile and takes them off; both are in the activity log", async ({ page }) => {
  await signIn(page, "09130000097", { name: "همکار تازه", next: "/shop" });
  await page.context().clearCookies();
  await asTeam(page);
  await page.goto(`${ADMIN}/admin/team`);
  await page.getByLabel("شماره‌ی موبایل").fill("09130000097");
  await page.getByRole("button", { name: "افزودن" }).click();
  const row = page.getByRole("row").filter({ hasText: "همکار تازه" });
  await expect(row).toBeVisible();
  await row.getByRole("button", { name: /برداشتن از تیم/ }).click();
  await expect(row).toHaveCount(0);
  await page.goto(`${ADMIN}/admin/log?kind=team`);
  await expect(page.getByRole("row").filter({ hasText: "افزودن به تیم" })).toBeVisible();
  await expect(page.getByRole("row").filter({ hasText: "برداشتن از تیم" })).toBeVisible();
});

test("F-21.R19: exports download as CSV; F-06.R7: a missing work answers 404", async ({ page }) => {
  await asTeam(page);
  const res = await page.request.get(`${ADMIN}/admin/export/orders`);
  expect(res.headers()["content-type"]).toContain("text/csv");
  expect(await res.text()).toContain("order_id,created_at,status");
  expect((await page.request.get("/works/no-such-work")).status()).toBe(404);
  expect((await page.request.get("/works/bowl")).status()).toBe(200);
});

test("F-17.R1: an artist switches plan in «حساب من» after a confirm", async ({ page }) => {
  await signIn(page, "09130000098", { name: "مریم", next: "/shop" });
  const sql = db();
  const [u] = await sql`select id from users where phone = '09130000098'`;
  await sql`update artists set user_id = ${u.id} where id = 'maryam'`;
  try {
    await page.goto("/dashboard");
    const plans = page.getByRole("region", { name: "طرح من" });
    await expect(plans).toContainText("طرح فعلی شما");
    await plans.getByRole("button", { name: "تغییر به حرفه‌ای" }).click();
    await page.getByRole("alertdialog").getByRole("button", { name: "بله، تغییر کند" }).click();
    await expect(plans.getByRole("button", { name: "تغییر به استودیو" })).toBeVisible();
    expect((await sql`select plan from artists where id = 'maryam'`)[0].plan).toBe("pro");
  } finally {
    await sql`update artists set user_id = null, plan = 'studio' where id = 'maryam'`;
    await sql`delete from plan_changes where artist_id = 'maryam' and changed_by is not null`;
    await sql.end();
  }
});
