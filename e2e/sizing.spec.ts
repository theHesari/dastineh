import { expect, test } from "@playwright/test";

const sizes = [[390, 844], [768, 1024], [1920, 1080]] as const;

for (const [width, height] of sizes) {
  test(`chooser fills the screen at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const doors = (await page.locator("main section").first().boundingBox())!;
    expect(Math.abs(doors.y + doors.height - height)).toBeLessThanOrEqual(1);
  });

  // DESIGN-SYSTEM §3, §8: /shop's hero reads from the start edge at every width, like its /sell twin (artist-layout.spec).
  test(`/shop hero verse starts at the start edge at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/shop");
    const verse = page.locator("main blockquote p").first();
    await expect(verse).toBeVisible();
    const [text, box] = await verse.evaluate((n) => {
      const r = document.createRange();
      r.selectNodeContents(n);
      return [r.getBoundingClientRect().right, n.getBoundingClientRect().right];
    });
    expect(Math.abs(text - box)).toBeLessThanOrEqual(2);
  });

  // DESIGN-SYSTEM §3: buyer pages read from the start edge (right in RTL); only empty states and system pages centre.
  for (const path of ["/search?occasion=yalda", "/artists/maryam", "/works/bowl", "/occasions/yalda", "/cart", "/sign-in"]) {
    test(`${path} title starts at the start edge at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      const h1 = page.locator("main h1").first();
      await expect(h1).toBeVisible();
      const [text, box] = await h1.evaluate((n) => {
        const r = document.createRange();
        r.selectNodeContents(n);
        return [r.getBoundingClientRect().right, n.getBoundingClientRect().right];
      });
      expect(Math.abs(text - box)).toBeLessThanOrEqual(2);
      expect(await h1.evaluate((n) => getComputedStyle(n).textAlign)).toMatch(/start|right/);
    });
  }
}

test("phone header: one 64px row, then the section links in one scrolling strip (DESIGN-SYSTEM §6)", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/shop");
  expect((await page.locator("header").boundingBox())!.height).toBeLessThanOrEqual(64 + 52 + 1);
  const strip = page.locator("header").getByRole("navigation", { name: "بخش‌های دستینه" });
  await expect(strip.getByRole("link").first()).toBeVisible();
  const tops = await strip.getByRole("link").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
  expect(new Set(tops).size).toBe(1);
});

test("sell reasons never leave one alone on a row", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/sell");
  const tops = await page.locator("main h3").evaluateAll((els) => els.slice(0, 3).map((e) => Math.round(e.getBoundingClientRect().top)));
  expect(new Set(tops).size === 1 || new Set(tops).size === 3).toBe(true);
});

for (const path of ["/shop", "/sell"]) {
  test(`${path} hero: verse and action beside a maker's hands, credited and linked (F-02.R1a, F-03)`, async ({ page }) => {
    for (const w of [1280, 390]) {
      await page.setViewportSize({ width: w, height: 900 });
      await page.goto(path);
      const hero = page.locator("main section").first();
      const verse = (await hero.locator("blockquote").boundingBox())!;
      const photo = hero.locator("figure");
      const box = (await photo.boundingBox())!;
      if (w >= 900) expect(verse.x).toBeGreaterThan(box.x + box.width - 1); // RTL: text on the right, photo on the left
      else expect(box.y).toBeGreaterThan(verse.y); // phones: photo under the text
      await expect(photo.getByRole("link", { name: /^دستانِ / })).toHaveAttribute("href", /^\/artists\//);
      await expect.poll(() => photo.locator("img").evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth)).toBeGreaterThan(0);
    }
  });
}

test("wide screens keep a section's title in the margin while its content scrolls (Brand §8.1)", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 700 });
  await page.goto("/shop");
  const title = page.getByRole("heading", { level: 2, name: "بر اساس نوع کار" });
  expect(await title.evaluate((h) => getComputedStyle(h.parentElement!).position)).toBe("sticky");
  await expect(page.locator("section", { has: title }).getByRole("link", { name: "بیشتر ببینید" })).toHaveAttribute("href", "/search");
});

test("/shop fresh works slide sideways in one row (DESIGN-SYSTEM §10)", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 700 });
  await page.goto("/shop");
  const row = page.getByRole("region", { name: "تازه از کارگاه‌ها" });
  await expect(row.getByRole("link", { name: "بیشتر ببینید" })).toHaveAttribute("href", "/search");
  const cards = row.locator('a[href^="/works/"]');
  const [a, b] = [(await cards.nth(0).boundingBox())!, (await cards.nth(1).boundingBox())!];
  expect(Math.abs(a.y - b.y)).toBeLessThan(2);
});

test("/shop sections come in order: fresh works, occasions, types, an artist, tell us, the makers band", async ({ page }) => {
  await page.goto("/shop");
  const titles = ["تازه از کارگاه‌ها", "برای مناسبت‌ها", "بر اساس نوع کار", "آشنایی با هنرمند", "چیزی را که می‌خواستید پیدا نکردید؟", "هنرمند هستید؟"];
  for (const t of titles) await expect(page.getByRole("heading", { level: 2, name: t })).toBeVisible();
  const ys = await Promise.all(titles.map(async (t) => (await page.getByRole("heading", { level: 2, name: t }).boundingBox())!.y));
  expect([...ys].sort((x, y) => x - y)).toEqual(ys);
});

test("product photos zoom in slowly on hover", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/search?occasion=yalda");
  const card = page.locator('a[href="/works/bowl"]:visible');
  await card.hover();
  await expect.poll(() => card.locator("img").evaluate((i) => new DOMMatrix(getComputedStyle(i).transform).a)).toBeGreaterThan(1.035); // settles at 104% (DESIGN-SYSTEM §4)
});

test("product page: photos and details side by side; the shorter column stays still while the other scrolls", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 560 });
  await page.goto("/works/bowl");
  await page.getByRole("heading", { level: 1 }).waitFor();
  const media = page.locator("[data-part=gallery]");
  const info = page.locator("[data-part=details]");
  const [m0, i0] = [(await media.boundingBox())!, (await info.boundingBox())!];
  expect(Math.abs(m0.y - i0.y)).toBeLessThan(4); // same row
  expect(m0.x).toBeGreaterThan(i0.x); // RTL: photos on the right
  const step = Math.max(10, Math.abs(m0.height - i0.height) - 4); // within the sticky range of the shorter column
  const top = await page.evaluate(() => document.documentElement.scrollTop);
  await page.evaluate((y) => window.scrollTo(0, y), top + (m0.y - 32) + step);
  await page.waitForTimeout(200);
  const [m1, i1] = [(await media.boundingBox())!, (await info.boundingBox())!];
  const moved = (a: number, b: number) => Math.abs(a - b);
  const stillMedia = moved(m1.y, 32) < 2 && moved(i1.y, 32) > step - 4;
  const stillInfo = moved(i1.y, 32) < 2 && moved(m1.y, 32) > step - 4;
  expect(stillMedia || stillInfo).toBe(true);
});

test("product page stacks photo above details on phones", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/works/bowl");
  await page.getByRole("heading", { level: 1 }).waitFor();
  const m = (await page.locator("[data-part=gallery]").boundingBox())!;
  const i = (await page.locator("[data-part=details]").boundingBox())!;
  expect(m.y + m.height).toBeLessThanOrEqual(i.y + 1);
});


test("system pages: illustration, title, text and actions sit close together", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/missing-page");
  const art = (await page.locator("main img").boundingBox())!;
  const title = (await page.getByRole("heading", { level: 1 }).boundingBox())!;
  const action = (await page.getByRole("link", { name: "بازگشت به صفحه‌ی اصلی" }).boundingBox())!;
  expect(title.y - (art.y + art.height)).toBeLessThan(64);
  expect(action.y - (title.y + title.height)).toBeLessThan(140);
});

test("/sell sections in the owner's order (DESIGN-SYSTEM §10): process, an artist, figures, plans band, terms, questions, buyers", async ({ page }) => {
  await page.goto("/sell");
  const titles = ["از ثبت‌نام تا انتشار", "هنرمندانی که اینجا می‌فروشند", "فروش در دستینه", "طرح‌ها و هزینه‌ها", "قوانین و شرایط", "سؤالی درباره‌ی فروش دارید؟", "دنبال کار دست‌ساز هستید؟"];
  const ys = await Promise.all(titles.map(async (t) => (await page.getByRole("heading", { level: 2, name: t }).boundingBox())!.y));
  expect([...ys].sort((x, y) => x - y)).toEqual(ys);
});
