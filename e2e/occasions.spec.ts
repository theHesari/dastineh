import { expect, test } from "@playwright/test";
import { db } from "./helpers/auth";

const card = 'a[href^="/works/"]:visible';

test("F-19: the Nowruz page uses its approved verse and lists its works", async ({ page }) => {
  await page.goto("/occasions/nowruz");
  await expect(page.getByText("برآمد باد صبح و بوی نوروز")).toBeVisible();
  await expect(page.locator("cite")).toContainText("سعدی");
  await expect(page.locator(card)).toHaveCount(9);
  await expect(page.locator("main svg[aria-hidden='true']").first()).toBeVisible();
});

test("F-19.R2: Yalda and gift carry their own verses", async ({ page }) => {
  await page.goto("/occasions/gift");
  await expect(page.getByText("از گلستان من بِبَر ورقی")).toBeVisible();
  await page.goto("/occasions/yalda");
  await expect(page.getByText("واندر آن ظلمتِ شب، آبِ حیاتم دادند")).toBeVisible();
  await expect(page.locator("cite")).toContainText("حافظ");
  await expect(page.locator(card)).toHaveCount(9);
});

test("the /shop occasion chips open occasion pages", async ({ page }) => {
  await page.goto("/shop");
  await page.getByRole("link", { name: "نوروز" }).first().click(); // the hero chip (the occasion tile below links the same place)
  await expect(page).toHaveURL(/\/occasions\/nowruz$/);
});

test("F-19.R8: an occasion with no works suggests other occasions; inactive ones don't exist", async ({ page }) => {
  const sql = db();
  await sql`create temp table if not exists keep as select * from work_occasions where occasion_slug = 'gift'`;
  const kept = await sql`delete from work_occasions where occasion_slug = 'gift' returning *`;
  try {
    await page.goto("/occasions/gift");
    await expect(page.locator(card)).toHaveCount(0);
    await expect(page.getByRole("link", { name: "یلدا" })).toBeVisible();
    await sql`update occasions set active = false where slug = 'gift'`;
    await page.goto("/occasions/gift");
    await expect(page.getByRole("heading", { name: "این صفحه پیدا نشد" })).toBeVisible();
  } finally {
    await sql`update occasions set active = true where slug = 'gift'`;
    for (const r of kept) await sql`insert into work_occasions ${sql(r)} on conflict do nothing`;
    await sql.end();
  }
});

test("DESIGN-SYSTEM §10: the /shop occasion tiles show each occasion's drawing, not a work photo", async ({ page }) => {
  await page.goto("/shop");
  const tiles = page.locator("#occasions li");
  await expect(tiles).toHaveCount(3);
  await expect(tiles.locator("svg")).toHaveCount(3);
  await expect(tiles.locator("img")).toHaveCount(0);
});
