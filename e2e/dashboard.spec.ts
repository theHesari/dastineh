import { expect, test } from "@playwright/test";
import sharp from "sharp";
import { resetAuth, signIn } from "./helpers/auth";

test.beforeEach(() => resetAuth());
test.afterAll(() => resetAuth());

test("F-12: an artist sees their works, adds one, gets a success note, and can sign out", async ({ page }) => {
  await signIn(page, "09130000030", { name: "نرگس", next: "/dashboard/works/new" });
  await page.goto("/dashboard");
  await expect(page.getByText("هنوز کاری منتشر نکرده‌اید.")).toBeVisible();
  await page.getByRole("link", { name: "کار تازه بگذارید" }).click();
  const png = await sharp({ create: { width: 40, height: 50, channels: 3, background: "#a8362a" } }).png().toBuffer();
  await page.getByLabel("عکس کار").setInputFiles({ name: "a.png", mimeType: "image/png", buffer: png });
  await page.getByLabel("عنوان").fill("بشقاب لعابی");
  await page.getByLabel("قیمت (تومان)").fill("320000");
  await page.getByLabel("نوع کار").selectOption("kitchen");
  await page.getByRole("button", { name: "انتشار" }).click();
  await expect(page.getByRole("status").filter({ hasText: "کارتان منتشر شد." })).toBeVisible();
  await expect(page.locator('a[href^="/works/"]:visible')).toHaveCount(1);
  await expect(page.locator('[data-variant="primary"]:visible')).toHaveCount(0);
  await page.getByRole("button", { name: "خروج" }).click();
  await page.waitForURL((url) => url.pathname !== "/dashboard");
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/sign-in/);
});

test("a signed-in buyer without an artist profile is pointed to /sell", async ({ page }) => {
  await signIn(page, "09130000031", { name: "علی", next: "/dashboard" });
  await expect(page.getByRole("link", { name: "فروش در دستینه" })).toHaveAttribute("href", "/sell");
});
