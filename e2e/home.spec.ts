import { expect, test } from "@playwright/test";
import { copy } from "../src/copy";

const h = copy.home.hero;
const doors = copy.home.chooser;

test("desktop: both doors are visible without scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  for (const text of [h.buyerVerse, h.artistVerse]) await expect(page.getByText(text)).toBeInViewport();
  for (const name of [doors.buyerDoor, doors.artistDoor]) await expect(page.getByRole("link", { name })).toBeInViewport();
});

test("mobile: the buyer door comes first", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const buyer = await page.getByText(h.buyerVerse).boundingBox();
  const artist = await page.getByText(h.artistVerse).boundingBox();
  expect(buyer!.y).toBeLessThan(artist!.y);
});

test("keyboard reaches both doors with a visible outline", async ({ page }) => {
  await page.goto("/");
  for (const name of [doors.buyerDoor, doors.artistDoor]) {
    const target = page.getByRole("link", { name });
    for (let i = 0; i < 20 && !(await target.evaluate((el) => el === document.activeElement)); i++) await page.keyboard.press("Tab");
    await expect(target).toBeFocused();
    expect(await target.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe("none");
  }
});

test("chooser doors are text-and-icon buttons whose icon turns on hover; header shows the seal and the name (DESIGN-SYSTEM §6)", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('[data-variant^="ghost"]')).toHaveCount(2);
  const door = page.getByRole("link", { name: copy.home.chooser.buyerDoor });
  const icon = door.locator("svg");
  const before = await icon.evaluate((el) => getComputedStyle(el).transform);
  await door.hover();
  await expect.poll(() => icon.evaluate((el) => getComputedStyle(el).transform)).not.toBe(before);
  await expect(page.locator("header").getByRole("link", { name: copy.common.name })).toHaveAttribute("href", "/");
  await expect(page.locator("header").getByRole("img", { name: copy.common.name })).toBeVisible();
});
