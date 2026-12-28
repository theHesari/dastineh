import { createHash } from "node:crypto";
import type { Page } from "@playwright/test";
import postgres from "postgres";

// F-21: the admin app runs on its own port in e2e (playwright.config); session cookies are per host, so one sign-in serves both.
export const ADMIN = "http://localhost:3101";

export const db = () => postgres(process.env.DATABASE_URL_TEST ?? "postgres://localhost/dastineh_test", { onnotice: () => {} });

// The production build never reveals codes, so tests overwrite the latest code with a known one.
export async function setKnownCode(phone: string, code = "12345") {
  const sql = db();
  const hash = createHash("sha256").update(`${phone}:${code}`).digest("hex");
  await sql`update otp_codes set code_hash = ${hash} where id = (select max(id) from otp_codes where phone = ${phone})`;
  await sql.end();
}

// Parallel specs all ask for codes from 127.0.0.1; the 10-an-hour address limit (F-10) would trip in a full run.
export async function clearCodes() {
  const sql = db();
  await sql`delete from otp_codes`;
  await sql.end();
}

export async function resetAuth(phonePrefix = "0913") {
  const sql = db();
  await sql`delete from otp_codes`;
  await sql`delete from works where artist_id in (select a.id from artists a join users u on u.id = a.user_id where u.phone like ${phonePrefix + "%"})`;
  await sql`delete from verifications where artist_id in (select a.id from artists a join users u on u.id = a.user_id where u.phone like ${phonePrefix + "%"})`;
  await sql`delete from artists where user_id in (select id from users where phone like ${phonePrefix + "%"})`;
  await sql`delete from users where phone like ${phonePrefix + "%"}`;
  await sql.end();
}

export async function signIn(page: Page, phone: string, opts: { name?: string; next?: string } = {}) {
  await page.goto(`/sign-in${opts.next ? `?next=${encodeURIComponent(opts.next)}` : ""}`);
  await page.getByLabel("شماره‌ی موبایل", { exact: true }).filter({ visible: true }).fill(phone);
  await clearCodes();
  await page.getByRole("button", { name: "دریافت کد" }).click();
  await page.getByLabel("کد تأیید").waitFor();
  await setKnownCode(phone);
  await page.getByLabel("کد تأیید").fill("12345");
  await page.getByRole("button", { name: "ورود", exact: true }).click();
  if (opts.name) {
    // New numbers are asked for a name only after a correct code.
    await page.getByLabel("نام شما").fill(opts.name);
    await page.getByRole("button", { name: "ساختن حساب" }).click();
  }
  await page.waitForURL((url) => !url.pathname.startsWith("/sign-in"));
  // F-11.R14, F-17.R14: a new artist tells their story and picks a plan before the first work (the redirect may land
  // after the URL wait).
  if (opts.next?.startsWith("/dashboard/works/new")) {
    const h1 = page.locator("main:visible h1");
    await h1.filter({ hasText: /از هنرتان بگویید|طرحتان را انتخاب کنید|اولین کارتان را بگذارید/ }).waitFor();
    if (new URL(page.url()).pathname === "/dashboard/about") await tellStory(page);
    else if ((await h1.innerText()) === "طرحتان را انتخاب کنید") await pickPlan(page);
  }
}

// F-17.R14: the plan step, shown in place on the first-work screen (and «حساب من») until a plan is chosen.
export async function pickPlan(page: Page, plan: "استودیو" | "حرفه‌ای" = "استودیو") {
  const main = page.locator("main:visible");
  await main.getByLabel(plan).check();
  await main.getByRole("button", { name: "ادامه", exact: true }).click();
  await main.getByRole("heading", { level: 1, name: "طرحتان را انتخاب کنید" }).waitFor({ state: "detached" });
}

export async function tellStory(page: Page, story = { craft: "سفالگر", bio: "کاسه و بشقاب سفالی می‌سازم و لعابشان را خودم درست می‌کنم." }) {
  await page.getByLabel("هنر شما").fill(story.craft);
  await page.getByLabel("داستان کارتان").fill(story.bio);
  await page.getByRole("button", { name: "ذخیره و ادامه" }).click();
  await page.waitForURL((url) => url.pathname !== "/dashboard/about");
  const h1 = page.locator("main:visible h1").first();
  await h1.waitFor();
  if ((await h1.innerText()) === "طرحتان را انتخاب کنید") await pickPlan(page);
}

export async function makeTeam(phone: string) {
  const sql = db();
  await sql`update users set role = 'team' where phone = ${phone}`;
  await sql.end();
}

export async function addArtistRequest(phone: string, name: string) {
  const sql = db();
  const [u] = await sql`insert into users (phone, name) values (${phone}, ${name}) on conflict (phone) do update set name = excluded.name returning id`;
  await sql`insert into artists (id, user_id, name) values (${u.id}, ${u.id}, ${name}) on conflict do nothing`;
  await sql`insert into verifications (artist_id, status) values (${u.id}, 'requested') on conflict (artist_id) do update set status = 'requested', reason = null`;
  await sql.end();
  return u.id as string;
}
