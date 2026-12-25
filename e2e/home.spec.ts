import { expect, test } from "@playwright/test";

const hero = {
  buyerVerse: "دست از طلب ندارم تا کامِ من برآید",
  artistVerse: "هنر چشمهٔ زاینده است و دولت پاینده",
  start: "فروش را شروع کنید",
};

test("desktop: both doors are visible without scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  for (const text of [hero.buyerVerse, hero.artistVerse]) await expect(page.getByText(text)).toBeInViewport();
  await expect(page.getByRole("searchbox")).toBeInViewport();
  await expect(page.getByRole("link", { name: hero.start })).toBeInViewport();
});

test("mobile: the buyer half comes first", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const buyer = await page.getByText(hero.buyerVerse).boundingBox();
  const artist = await page.getByText(hero.artistVerse).boundingBox();
  expect(buyer!.y).toBeLessThan(artist!.y);
});

test("keyboard reaches search, chips and the sell button with a visible outline", async ({ page }) => {
  await page.goto("/");
  const targets = [page.getByRole("searchbox"), page.getByRole("link", { name: "یلدا" }), page.getByRole("link", { name: hero.start })];
  for (const target of targets) {
    for (let i = 0; i < 30 && !(await target.evaluate((el) => el === document.activeElement)); i++) await page.keyboard.press("Tab");
    await expect(target).toBeFocused();
    expect(await target.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe("none");
  }
});

test("hero exception: exactly one seal and one indigo primary", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('[data-variant="primary"]')).toHaveCount(1);
  await expect(page.locator('[data-variant="artist"]')).toHaveCount(1);
});
