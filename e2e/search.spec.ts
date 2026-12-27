import { expect, test } from "@playwright/test";

// :visible — Next keeps recently visited pages mounted but hidden.
const card = 'a[href^="/works/"]:visible';

test("F-05.UC1: the «یلدا» filter shows the Yalda works", async ({ page }) => {
  await page.goto("/search");
  await page.getByRole("link", { name: "یلدا" }).click();
  await expect(page).toHaveURL(/\/search\?occasion=yalda$/);
  await expect(page.locator(card)).toHaveCount(9);
  await expect(page.getByRole("link", { name: "یلدا" })).toHaveAttribute("aria-current", "true");
});

test("F-04.R1: text search with Arabic letters finds the work", async ({ page }) => {
  await page.goto("/shop");
  await page.getByRole("searchbox").fill("كاسه");
  await page.getByRole("searchbox").press("Enter");
  await expect(page.locator(card)).toHaveCount(2); // the clay bowl and the turned wooden bowl
  await expect(page.getByRole("searchbox")).toHaveValue("كاسه");
});

test("filters combine in the URL and keep the query", async ({ page }) => {
  await page.goto("/search?occasion=yalda");
  await page.getByRole("main").getByRole("link", { name: "دکور خانه" }).click(); // the header and footer list the types too
  await expect(page).toHaveURL(/occasion=yalda/);
  await expect(page).toHaveURL(/category=decor/);
  await expect(page.locator(card)).toHaveCount(5);
});

test("price range filters by Toman, accepting Persian digits", async ({ page }) => {
  await page.goto("/search?min=۴۰۰٬۰۰۰&max=۱٬۰۰۰٬۰۰۰");
  await expect(page.locator(card)).toHaveCount(9);
});

test("F-04.UC1: zero results shows the message and at least two next steps", async ({ page }) => {
  await page.goto("/search?q=آینه");
  await expect(page.getByText("برای «آینه» چیزی پیدا نکردیم.", { exact: false })).toBeVisible();
  await expect(page.locator(card)).toHaveCount(0);
  expect(await page.locator("main a[href^='/search?']").count()).toBeGreaterThanOrEqual(2);
});

test("unknown filters and a page past the end never fail", async ({ page }) => {
  for (const url of ["/search?occasion=unknown", "/search?page=99", "/search?category="]) {
    const res = await page.goto(url);
    expect(res!.status()).toBe(200);
  }
});

test("crafted URLs render the page, never an error", async ({ page }) => {
  for (const url of ["/search?page=1e20", "/search?page=Infinity", "/search?q=%00", "/search?occasion=%00"]) {
    await page.goto(url);
    await expect(page.getByRole("heading", { level: 1, name: "جست‌وجو" })).toBeVisible();
    await expect(page.getByRole("searchbox")).toBeVisible();
  }
});

test("F-05.R15: emptying the search box drops the search; the price fields follow Back", async ({ page }) => {
  await page.goto("/search?q=کاسه");
  await page.getByRole("searchbox").fill("");
  await page.getByRole("searchbox").press("Enter");
  await expect(page).not.toHaveURL(/q=/);
  await page.goto("/search?category=decor");
  await page.getByLabel("قیمت (تومان) از").fill("100000");
  await page.getByRole("button", { name: "اعمال فیلترها" }).click();
  await expect(page).toHaveURL(/min=100000/);
  await page.waitForLoadState("networkidle"); // the filtered results have arrived (a person can't press Back faster)
  await page.goBack();
  await expect(page).not.toHaveURL(/min=/);
  await expect(page.getByLabel("قیمت (تومان) از")).toHaveValue("");
});
