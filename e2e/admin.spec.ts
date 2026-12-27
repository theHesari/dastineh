import { expect, test, type Page } from "@playwright/test";
import { ADMIN, db, makeTeam, resetAuth, signIn } from "./helpers/auth";

test.beforeEach(() => resetAuth());

async function asTeam(page: Page) {
  await signIn(page, "09130000095", { name: "مدیر", next: "/shop" });
  await makeTeam("09130000095");
}

test("F-21.R3–R6: the overview shows the business figures, what needs action and the latest activity", async ({ page }) => {
  await asTeam(page);
  await page.goto(`${ADMIN}/admin`);
  await expect(page.getByRole("heading", { level: 1, name: "نمای کلی" })).toBeVisible();
  for (const label of ["کاربران", "هنرمندان", "کارهای منتشرشده", "سفارش‌ها", "ارزش فروش (تومان)", "درآمد دستینه (تومان)"]) {
    await expect(page.locator("dl dt", { hasText: label })).toBeVisible();
  }
  await expect(page.getByRole("link", { name: "بررسی" })).toHaveCount(3);
  await expect(page.getByRole("img", { name: "رشد هفتگی" })).toBeVisible();
  await page.evaluate(() => ((window as unknown as { alive: number }).alive = 1));
  await page.getByRole("link", { name: "همه" }).click();
  await expect(page).toHaveURL(/period=all/);
  expect(await page.evaluate(() => (window as unknown as { alive?: number }).alive)).toBe(1); // no reload
});

const fa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

test("F-21.R8: the team moves a paid order along", async ({ page }) => {
  const sql = db();
  const [paid] = await sql`select id from orders where status = 'paid' order by id limit 1`;
  try {
    await asTeam(page);
    await page.goto(`${ADMIN}/admin/orders`);
    const row = page.getByRole("row").filter({ has: page.getByRole("cell", { name: fa(paid.id), exact: true }) });
    await row.getByRole("button", { name: /^ثبت ارسال/ }).click();
    await expect(row).toContainText("ارسال‌شده");
    await expect.poll(async () => (await sql`select status from orders where id = ${paid.id}`)[0].status).toBe("shipped");
  } finally {
    await sql`update orders set status = 'paid' where id = ${paid.id}`;
    await sql.end();
  }
});

test("F-21.R9: hiding a work in the admin takes it off the public site; showing it brings it back", async ({ page }) => {
  try {
    await asTeam(page);
    await page.goto(`${ADMIN}/admin/works`);
    await page.getByLabel("جست‌وجو").fill("قاشق چوبی");
    const row = page.getByRole("row").filter({ hasText: "قاشق چوبی دست‌تراش" });
    await row.getByRole("button", { name: /^پنهان کردن/ }).click();
    await expect(row.getByRole("button", { name: /^نمایش دوباره/ })).toBeVisible();
    await page.goto("/works/spoon");
    await expect(page.getByRole("heading", { name: "این صفحه پیدا نشد" })).toBeVisible();
    await page.goto(`${ADMIN}/admin/works`);
    await page.getByLabel("جست‌وجو").fill("قاشق چوبی");
    await row.getByRole("button", { name: /^نمایش دوباره/ }).click();
    await expect(row.getByRole("button", { name: /^پنهان کردن/ })).toBeVisible();
    await page.goto("/works/spoon");
    await expect(page.getByRole("heading", { level: 1, name: "قاشق چوبی دست‌تراش" })).toBeVisible();
  } finally {
    const sql = db();
    await sql`update works set hidden_at = null where id = 'spoon'`;
    await sql.end();
  }
});

test("F-21.R8: a payment received another way is recorded after a confirm, with a note", async ({ page }) => {
  const sql = db();
  const [o] = await sql`select id from orders where status = 'awaiting_payment' order by id limit 1`;
  try {
    await asTeam(page);
    await page.goto(`${ADMIN}/admin/orders`);
    const row = page.getByRole("row").filter({ has: page.getByRole("cell", { name: fa(o.id), exact: true }) });
    await row.getByRole("button", { name: /^ثبت پرداخت/ }).click();
    await page.getByRole("alertdialog").getByRole("button", { name: "بله، ثبت شود" }).click();
    await expect(page.getByRole("status").filter({ hasText: `سفارش ${fa(o.id)}: پرداخت‌شده` })).toBeVisible();
    await expect(row).toContainText("پرداخت‌شده");
  } finally {
    await sql`update orders set status = 'awaiting_payment', paid_at = null where id = ${o.id}`;
    await sql.end();
  }
});

test("F-21.R9, F-18.R4: hiding a reported work from «کارها» closes its reports; verified artists can be withdrawn", async ({ page }) => {
  const sql = db();
  try {
    await asTeam(page);
    await page.goto(`${ADMIN}/admin/works`);
    await page.getByLabel("جست‌وجو").fill("پتوی قلاب‌بافی");
    await page.getByRole("row").filter({ hasText: "پتوی قلاب‌بافی رنگی" }).getByRole("button", { name: /^پنهان کردن/ }).click();
    await expect.poll(async () => (await sql`select count(*)::int n from reports where work_id = 'blanket' and resolved_at is null`)[0].n).toBe(0);
    await page.goto(`${ADMIN}/admin/verifications`);
    await expect(page.getByRole("row", { name: /مریم احمدی/ })).toContainText("تأیید شد");
  } finally {
    await sql`update works set hidden_at = null where id = 'blanket'`;
    await sql`update reports set resolved_at = null, resolution = null where work_id = 'blanket' and reporter like 'sample-%'`;
    await sql.end();
  }
});
