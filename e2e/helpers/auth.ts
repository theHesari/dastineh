import { createHash } from "node:crypto";
import type { Page } from "@playwright/test";
import postgres from "postgres";

export const db = () => postgres(process.env.DATABASE_URL_TEST ?? "postgres://localhost/dastineh_test", { onnotice: () => {} });

// The production build never reveals codes, so tests overwrite the latest code with a known one.
export async function setKnownCode(phone: string, code = "12345") {
  const sql = db();
  const hash = createHash("sha256").update(`${phone}:${code}`).digest("hex");
  await sql`update otp_codes set code_hash = ${hash} where id = (select max(id) from otp_codes where phone = ${phone})`;
  await sql.end();
}

export async function resetAuth(phonePrefix = "0913") {
  const sql = db();
  await sql`delete from otp_codes`;
  await sql`delete from works where artist_id in (select a.id from artists a join users u on u.id = a.user_id where u.phone like ${phonePrefix + "%"})`;
  await sql`delete from artists where user_id in (select id from users where phone like ${phonePrefix + "%"})`;
  await sql`delete from users where phone like ${phonePrefix + "%"}`;
  await sql.end();
}

export async function signIn(page: Page, phone: string, opts: { name?: string; next?: string } = {}) {
  await page.goto(`/sign-in${opts.next ? `?next=${encodeURIComponent(opts.next)}` : ""}`);
  await page.getByLabel("شماره‌ی موبایل").fill(phone);
  await page.getByRole("button", { name: "دریافت کد" }).click();
  await page.getByLabel("کد تأیید").waitFor();
  await setKnownCode(phone);
  await page.getByLabel("کد تأیید").fill("12345");
  await page.getByRole("button", { name: "ورود", exact: true }).click();
  if (opts.name) {
    // New numbers are asked for a name only after a correct code.
    await page.getByLabel("نام شما").fill(opts.name);
    await page.getByRole("button", { name: "ورود", exact: true }).click();
  }
  await page.waitForURL((url) => !url.pathname.startsWith("/sign-in"));
}
