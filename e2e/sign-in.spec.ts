import { expect, test } from "@playwright/test";
import { resetAuth, setKnownCode, signIn } from "./helpers/auth";

test.beforeEach(() => resetAuth());

test("F-10: a new number signs up with a name and returns to next", async ({ page }) => {
  await signIn(page, "09130000001", { name: "مریم", next: "/dashboard" });
  await expect(page).toHaveURL(/\/dashboard$/);
});

test("a new number gets a clear name step after a correct code", async ({ page }) => {
  await page.goto("/sign-in");
  await page.getByLabel("شماره‌ی موبایل").fill("09130000005");
  await page.getByRole("button", { name: "دریافت کد" }).click();
  await page.getByLabel("کد تأیید").waitFor();
  await setKnownCode("09130000005");
  await page.getByLabel("کد تأیید").fill("12345");
  await page.getByRole("button", { name: "ورود", exact: true }).click();
  await expect(page.getByText("کد تأیید شد", { exact: false })).toBeVisible();
  await expect(page.getByLabel("کد تأیید")).toHaveCount(0);
  await page.getByLabel("نام شما").fill("سپیده");
  await page.getByRole("button", { name: "ساختن حساب" }).click();
  await page.waitForURL((u) => !u.pathname.startsWith("/sign-in"));
});

test("F-10.R6: a wrong code shows an error and can be retried", async ({ page }) => {
  await page.goto("/sign-in");
  await page.getByLabel("شماره‌ی موبایل").fill("۰۹۱۳ ۰۰۰ ۰۰۰۲");
  await page.getByRole("button", { name: "دریافت کد" }).click();
  await page.getByLabel("کد تأیید").waitFor();
  await setKnownCode("09130000002");
  await expect(page.getByLabel("نام شما")).toHaveCount(0); // no account hint before a correct code
  await page.getByLabel("کد تأیید").fill("99999");
  await page.getByRole("button", { name: "ورود", exact: true }).click();
  await expect(page.getByText("کد درست نیست", { exact: false })).toBeVisible();
  await expect(page.getByLabel("کد تأیید")).toHaveAttribute("aria-invalid", "true");
  await page.getByLabel("کد تأیید").fill("12345");
  await page.getByRole("button", { name: "ورود", exact: true }).click();
  await page.getByLabel("نام شما").fill("سارا");
  await page.getByRole("button", { name: "ساختن حساب" }).click();
  await expect(page).toHaveURL(/:3100\/$|\/shop$|\/sell$/);
});

test("an invalid phone shows the field error", async ({ page }) => {
  await page.goto("/sign-in");
  await page.getByLabel("شماره‌ی موبایل").fill("021 1234");
  await page.getByRole("button", { name: "دریافت کد" }).click();
  await expect(page.getByText("شماره‌ی موبایل درست نیست", { exact: false })).toBeVisible();
});

test("next must be a local path", async ({ page }) => {
  await signIn(page, "09130000003", { name: "علی", next: "https://evil.example/x" });
  await expect(page).toHaveURL(/localhost:3100/);
});

test("the dashboard sends signed-out visitors to sign-in and back", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/sign-in\?next=%2Fdashboard/);
});

for (const next of ["/%09/example.com/x", "/%0A/example.com/x", "/%5Cexample.com"]) {
  test(`next=${next} never leaves the site`, async ({ page }) => {
    await signIn(page, "09130000004", { name: "مینا", next: decodeURIComponent(next) });
    await expect(page).toHaveURL(/^http:\/\/localhost:3100\//);
    await resetAuth();
  });
}

test("signed in, the header offers «حساب من» and /sign-in opens the dashboard, not the homepage", async ({ page }) => {
  await signIn(page, "09130000006", { name: "لیلا", next: "/shop" });
  await expect(page.locator("header").getByRole("link", { name: "حساب من" })).toBeVisible();
  await expect(page.locator("header").getByRole("link", { name: "ورود" })).toHaveCount(0);
  await page.goto("/sign-in");
  await expect(page).toHaveURL(/\/dashboard$/);
});

test("F-10.R14: «ورود» in the header brings the buyer back to the page they were on", async ({ page }) => {
  await page.goto("/works/teapot");
  await page.getByRole("link", { name: "ورود" }).click();
  await expect(page).toHaveURL(/sign-in\?next=%2Fworks%2Fteapot/);
});
