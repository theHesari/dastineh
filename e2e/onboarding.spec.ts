import { expect, test } from "@playwright/test";
import { db, resetAuth, setKnownCode } from "./helpers/auth";

test.beforeEach(() => resetAuth());
test.afterAll(() => resetAuth());

test("F-11.UC1, R14, F-17.R14: from /sell a new artist tells their story, chooses a plan, then lands on the first-work screen", async ({ page }) => {
  await page.goto("/sell");
  await page.getByRole("link", { name: "فروش را شروع کنید" }).click();
  await expect(page).toHaveURL(/\/sign-in\?next=%2Fdashboard%2Fworks%2Fnew&side=artist/);
  await expect(page.locator('[data-variant="artist"]:visible')).toHaveCount(1);
  await page.getByLabel("شماره‌ی موبایل", { exact: true }).filter({ visible: true }).fill("09130000010");
  await page.getByRole("button", { name: "دریافت کد" }).click();
  await page.getByLabel("کد تأیید").waitFor();
  await setKnownCode("09130000010");
  await page.getByLabel("کد تأیید").fill("12345");
  await page.getByRole("button", { name: "ورود", exact: true }).click();
  await page.getByLabel("نام شما").fill("نرگس");
  await page.getByRole("button", { name: "ساختن حساب" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "از هنرتان بگویید" })).toBeVisible();
  await expect(page.locator("main blockquote:visible")).toHaveCount(0);
  await page.getByRole("button", { name: "ذخیره و ادامه" }).click();
  await expect(page.getByText("چند جمله درباره‌ی کارتان بنویسید.")).toBeVisible();
  await page.getByLabel("هنر شما").fill("گلیم‌باف");
  await page.getByLabel("داستان کارتان").fill("گلیم را روی دار افقی می‌بافم.\n\nپشمش را خودم رنگ می‌کنم.");
  await page.getByRole("button", { name: "ذخیره و ادامه" }).click();
  await expect(page.getByRole("status").filter({ hasText: "معرفی‌تان ذخیره شد." })).toBeVisible();
  // F-17.R14: the plan step — nothing is picked for them, and «ادامه» without a pick says so.
  await expect(page.getByRole("heading", { level: 1, name: "طرحتان را انتخاب کنید" })).toBeVisible();
  const main = page.locator("main:visible");
  await expect(main.getByRole("radio", { checked: true })).toHaveCount(0);
  await expect(page.locator('[data-variant="artist"]:visible')).toHaveCount(1);
  await expect(page).toHaveURL(/\/dashboard\/works\/new$/); // shown in place on the first-work screen
  await page.goto("/dashboard"); // «حساب من» without a plan shows the plan step first, too
  await expect(page.getByRole("heading", { level: 1, name: "طرحتان را انتخاب کنید" })).toBeVisible();
  await page.goto("/dashboard/works/new");
  await main.getByRole("button", { name: "ادامه", exact: true }).click();
  await expect(page.getByText("یکی از دو طرح را انتخاب کنید.")).toBeVisible();
  await main.getByLabel("حرفه‌ای").check();
  await main.getByRole("button", { name: "ادامه", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "اولین کارتان را بگذارید" })).toBeVisible();
  await expect(page.getByRole("status").filter({ hasText: "طرح حرفه‌ای برایتان ثبت شد." })).toBeVisible();
  // Never sent back once the story exists.
  await page.goto("/dashboard/works/new");
  await expect(page.getByRole("heading", { level: 1, name: "اولین کارتان را بگذارید" })).toBeVisible();
  const sql = db();
  const [row] = await sql`select a.id, a.name, a.craft, a.bio, a.plan, a.plan_chosen from artists a join users u on u.id = a.user_id where u.phone = '09130000010'`;
  const history = await sql`select plan from plan_changes where artist_id = ${row.id}`;
  await sql.end();
  expect(row).toMatchObject({ name: "نرگس", craft: "گلیم‌باف", bio: "گلیم را روی دار افقی می‌بافم.\n\nپشمش را خودم رنگ می‌کنم.", plan: "pro", plan_chosen: true });
  expect(history.map((h) => h.plan)).toEqual(["pro"]);
  // Chosen once: the step is not shown again (they change plans in «حساب من», F-17.R12).
  await page.goto("/dashboard");
  await expect(page.getByText("طرح فعلی شما")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1, name: "طرحتان را انتخاب کنید" })).toHaveCount(0);
});
