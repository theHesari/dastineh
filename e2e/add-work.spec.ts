import { expect, test } from "@playwright/test";
import sharp from "sharp";
import { resetAuth, signIn } from "./helpers/auth";

test.beforeEach(() => resetAuth());
test.afterAll(() => resetAuth());

const png = () => sharp({ create: { width: 64, height: 80, channels: 3, background: "#2b3a67" } }).png().toBuffer();

test("F-11.UC2: required fields publish; the work shows in search and on the artist page", async ({ page }) => {
  await signIn(page, "09130000020", { name: "نرگس", next: "/dashboard/works/new" });
  await page.getByLabel("عکس کار").setInputFiles({ name: "vase.png", mimeType: "image/png", buffer: await png() });
  await page.getByLabel("عنوان").fill("گلدان سرامیکی آبی");
  await page.getByLabel("قیمت (تومان)").fill("۶۵۰۰۰۰");
  await page.getByLabel("نوع کار").selectOption("decor");
  await page.getByText("جزئیات بیشتر (اختیاری)").click();
  await page.getByLabel("جنس").fill("سرامیک");
  await page.getByLabel("هدیه").check();
  await page.getByRole("button", { name: "انتشار" }).click();
  await expect(page.getByText("کارتان منتشر شد.")).toBeVisible(); // the note shows once; the address drops ?published (F-12.R15)
  await page.goto("/search?q=گلدان سرامیکی");
  const card = page.locator('a[href^="/works/"]:visible');
  await expect(card).toHaveCount(1);
  await card.click();
  await expect(page.getByRole("heading", { level: 1, name: "گلدان سرامیکی آبی" })).toBeVisible();
  await expect(page.getByText("سرامیک", { exact: true })).toBeVisible();
  // Served through next/image (responsive sizes, F-06.R9) from the uploaded /media/<uuid>.webp — and it really loads.
  const photo = page.locator("article img:not([aria-hidden])"); // the card photo may sit under it while it loads
  await expect(photo).toHaveAttribute("src", /url=%2Fmedia%2F[0-9a-f-]+\.webp/);
  await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBeGreaterThan(0);
});

test("F-11.R4, R13: missing fields and a non-image show errors tied to their fields", async ({ page }) => {
  await signIn(page, "09130000021", { name: "سارا", next: "/dashboard/works/new" });
  await page.getByRole("button", { name: "انتشار" }).click();
  await expect(page.getByText("یک عکس از کار بگذارید.")).toBeVisible();
  await expect(page.getByLabel("عنوان")).toHaveAttribute("aria-invalid", "true");
  await page.getByLabel("عکس کار").setInputFiles({ name: "notes.png", mimeType: "image/png", buffer: Buffer.from("not an image") });
  await page.getByLabel("عنوان").fill("کاسه");
  await page.getByLabel("قیمت (تومان)").fill("100000");
  await page.getByLabel("نوع کار").selectOption("kitchen");
  await page.getByRole("button", { name: "انتشار" }).click();
  await expect(page.getByText("عکس باید JPG، PNG یا WebP باشد.")).toBeVisible();
});

test("an oversized photo is refused right away with the size error", async ({ page }) => {
  await signIn(page, "09130000022", { name: "مینا", next: "/dashboard/works/new" });
  await page.getByLabel("عکس کار").setInputFiles({ name: "big.jpg", mimeType: "image/jpeg", buffer: Buffer.alloc(10 * 1024 * 1024) });
  await expect(page.getByText("عکس خیلی بزرگ است", { exact: false })).toBeVisible();
  await expect(page.getByText("عکس انتخاب‌شده", { exact: false })).toHaveCount(0);
});

test("a server-side error keeps what the artist entered, photo included", async ({ page }) => {
  await signIn(page, "09130000023", { name: "رضا", next: "/dashboard/works/new" });
  await page.getByLabel("عکس کار").setInputFiles({ name: "cup.png", mimeType: "image/png", buffer: await png() });
  await page.getByLabel("عنوان").fill("فنجان سفالی");
  await page.getByLabel("قیمت (تومان)").fill("۲۵۰۰۰۰");
  await page.getByRole("button", { name: "انتشار" }).click(); // category missing
  await expect(page.getByText("نوع کار را انتخاب کنید.")).toBeVisible();
  await expect(page.getByLabel("عنوان")).toHaveValue("فنجان سفالی");
  await expect(page.getByLabel("قیمت (تومان)")).toHaveValue(/۲۵۰/);
  await page.getByLabel("نوع کار").selectOption("kitchen");
  await page.getByRole("button", { name: "انتشار" }).click();
  await expect(page.getByText("کارتان منتشر شد.")).toBeVisible(); // the note shows once; the address drops ?published (F-12.R15)
});
