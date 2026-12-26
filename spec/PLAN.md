# Dastineh Website — Phase 1 Implementation Plan (Foundation + Component Library)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Status:** done — merged 2026-12-25 (`0a123e0`). Kept as the record of what was planned; current behaviour lives in the specs.

**Goal:** A running Next.js app with the approved Dastineh design system as a tested React component library, a static homepage and the payment-unavailable page, built from the approved UI kit.

**Architecture:** One Next.js (App Router, TypeScript strict) app at the repo root. Design tokens are a single global CSS file; components are React + CSS Modules, presentational and prop-driven; all Persian copy lives in `src/copy`; sample listings come from `src/fixtures` until Phase 2 adds the database and `src/api`.

**Tech Stack:** Node 22 LTS, pnpm, Next.js (latest stable, App Router), React, TypeScript strict, CSS Modules, Vitest + React Testing Library + jsdom, vitest-axe, Playwright, ESLint (flat config), `@fontsource-variable/vazirmatn`, `@fontsource/noto-nastaliq-urdu`.

**Spec:** [PRODUCT-SPEC.md](PRODUCT-SPEC.md), [BRAND-SPEC.md](BRAND-SPEC.md), [TECHNICAL-SPEC.md](TECHNICAL-SPEC.md); approved visual reference: [`ui-kit/`](../ui-kit/index.html).

## Global Constraints

- RTL Persian throughout: `<html lang="fa" dir="rtl">` (Tech §1.1). Light mode only (Tech §1.5).
- WCAG 2.2 AA; text only in pairs listed in Brand §5 "Verified contrast"; focus ring 2px `ink` on light surfaces, 2px `paper` on `ink`/`indigo`/`seal`, offset 2px (Brand §5 rule 4).
- Touch targets ≥ 44×44px; body text ≥ 16px; nothing below 13px (Tech §2.4, Brand §7).
- One `seal` primary per screen; `seal` = buyer, `indigo` = artist; the homepage hero is the single exception (Brand §5 rules 1–2).
- Persian digits and Toman for every number shown; Persian separators `٬` (thousands) and `٫` (decimal) (Tech §1.4).
- No runtime request to any third-party host; fonts self-hosted from npm packages (Tech §3.3, §4.1).
- Tokens only from `src/tokens/tokens.css`; no hex values in component CSS (Tech §1.3).
- All user-facing Persian strings only in `src/copy/*`; every new string passes a `translation-quality` review before merge; verses only from Brand §4, spelled as Ganjoor.
- Separation of concerns and dependency direction per Tech §8; **no file over 150 lines of code** (ESLint `max-lines`: `max: 150, skipBlankLines: true, skipComments: true`).
- One component per file: `src/components/<Name>/<Name>.tsx`, `<Name>.module.css`, `<Name>.test.tsx`.

## Review Focus

1. **Prices typed in Persian, Arabic-Indic or Latin digits, with or without separators** («۴۸۰٬۰۰۰», «٤٨٠٠٠٠», `480,000`) must parse to `480000`; anything else yields the price error copy. → Task 3.
2. **Long Persian titles and maker names** at 320px must wrap inside the card, never overflow or truncate silently. → Task 9 (unit) and Task 12 (e2e no-horizontal-scroll).
3. **Mixed-direction text** (Latin words or digits inside a Persian title) must not reorder the price or the maker line — prices and codes are bidi-isolated. → Task 9.
4. **Keyboard-only use on dark surfaces**: every chip and button in the indigo hero half is reachable by Tab and shows the `paper` focus ring where the surface is dark. → Task 11 (e2e).
5. **Fonts blocked or slow**: text stays visible with the fallback stack (`font-display: swap`), and the wordmark falls back without breaking layout. → Task 2.

---

## Task 1: Scaffold the app and the guardrails

**Depends on:** —

**Files:**
- Create: `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `vitest.config.ts`, `vitest.setup.ts`, `playwright.config.ts`, `.gitignore`, `.nvmrc` (`22`)
- Create: `src/app/layout.tsx`, `src/app/page.tsx` (placeholder heading)
- Create: `tests/guardrails/max-lines.test.ts`, `tests/guardrails/fixtures/too-long.ts` (151 code lines), `tests/guardrails/fixtures/ok.ts` (150 code lines + comments/blank lines)

**Interfaces:**
- Produces: scripts `pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm e2e`, `pnpm verify` (= lint + typecheck + test).
- Produces: path alias `@/*` → `src/*`.

- [ ] **Step 1:** `pnpm create next-app@latest . --ts --app --eslint --no-tailwind --src-dir --import-alias "@/*"`; routes live in `src/app`. Record the installed Next.js version in TECHNICAL-SPEC §7.
- [ ] **Step 2: Write the failing guardrail test** `tests/guardrails/max-lines.test.ts`:
  ```ts
  it("rejects a file with 151 lines of code", async () => {
    const [r] = await new ESLint({ ignore: false }).lintFiles(["tests/guardrails/fixtures/too-long.ts"]);
    expect(r.messages.some((m) => m.ruleId === "max-lines")).toBe(true);
  });
  it("accepts 150 lines of code plus blank lines and comments", async () => {
    const [r] = await new ESLint({ ignore: false }).lintFiles(["tests/guardrails/fixtures/ok.ts"]);
    expect(r.messages.filter((m) => m.ruleId === "max-lines")).toHaveLength(0);
  });
  ```
- [ ] **Step 3:** Run `pnpm test tests/guardrails` → expected FAIL (rule not configured).
- [ ] **Step 4:** In `eslint.config.mjs` add `"max-lines": ["error", { max: 150, skipBlankLines: true, skipComments: true }]` for `src/**`, `tests/**`, `e2e/**`; ignore `.next`, lockfiles and `tests/guardrails/fixtures/**` (so `pnpm lint` stays green; the test lints them with `ignore: false`). Set `tsconfig` `strict: true`. Root layout: `<html lang="fa" dir="rtl">`.
- [ ] **Step 5:** Run `pnpm verify` → PASS. Run `pnpm build` → succeeds.
- [ ] **Step 6:** Commit `chore: scaffold Next.js app with max-lines guardrail`.

**Acceptance Criteria:**
- [ ] `pnpm verify` and `pnpm build` pass on a clean checkout.
- [ ] A 151-code-line file fails lint; 150 code lines + comments passes.
- [ ] Served HTML root has `lang="fa"` and `dir="rtl"`.

---

## Task 2: Tokens, fonts and base styles

**Depends on:** Task 1

**Files:**
- Create: `src/tokens/tokens.css` (copy of `ui-kit/css/tokens.css`, `--font-ui`/`--font-mark` pointing at the self-hosted families)
- Create: `src/tokens/palette.ts` (hex values as a typed record, for tests only), `src/tokens/contrast.ts`, `src/tokens/contrast.test.ts`
- Create: `src/app/fonts.ts`, `src/app/globals.css` (base rules from `ui-kit/css/base.css`, kit chrome removed)
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Produces: `type Token = "paper" | "cream" | "sand" | "ink" | "stone" | "dust" | "seal" | "seal-dark" | "seal-tint" | "indigo" | "indigo-dark" | "indigo-tint" | "success" | "success-bg" | "warning" | "warning-bg" | "error" | "error-bg"`
- Produces: `contrastRatio(fg: string, bg: string): number` (WCAG 2.x relative luminance).
- Produces: `ALLOWED_TEXT_PAIRS: ReadonlyArray<[Token, Token]>` and `BORDER_PAIRS` — the Brand §5 table.

- [ ] **Step 1: Failing tests** in `contrast.test.ts`: `contrastRatio("#1F1A17", "#FFFFFF")` ≈ `17.24` (±0.01); every `ALLOWED_TEXT_PAIRS` entry ≥ 4.5; every `BORDER_PAIRS` entry ≥ 3.0; `contrastRatio(palette.dust, palette.sand) < 3` (dust is never a border on sand); a test that `tokens.css` hex values equal `palette.ts` (parse the CSS file).
- [ ] **Step 2:** `pnpm test src/tokens` → FAIL.
- [ ] **Step 3:** Implement `contrast.ts`, `palette.ts`, `tokens.css`. Fonts: `next/font/local` with the `.woff2` files from `@fontsource-variable/vazirmatn` (arabic + latin subsets, weights 400–700) and `@fontsource/noto-nastaliq-urdu` (600, arabic subset), `display: "swap"`, CSS variables wired to `--font-ui` and `--font-mark`; fallback stacks exactly as in the kit tokens.
- [ ] **Step 4:** `pnpm test src/tokens` → PASS; `pnpm build`, then confirm the built HTML/CSS reference no `fonts.googleapis.com` or `fonts.gstatic.com`: `grep -r "googleapis\|gstatic" .next/static .next/server || echo clean` → `clean`.
- [ ] **Step 5:** Commit `feat: design tokens, contrast guard and self-hosted fonts`.

**Acceptance Criteria:**
- [ ] Every Brand §5 allowed pair is asserted in a test; the palette can't drift from the spec silently.
- [ ] No Google font host in the build output; `font-display: swap` on both faces.

---

## Task 3: Persian number and price formatting

**Depends on:** Task 1

**Files:**
- Create: `src/lib/digits.ts`, `src/lib/money.ts`, `src/lib/digits.test.ts`, `src/lib/money.test.ts`

**Interfaces:**
- Produces: `toPersianDigits(input: string | number): string`; `toLatinDigits(input: string): string` (Persian `۰–۹` and Arabic-Indic `٠–٩`).
- Produces: `formatToman(amount: number): string` → digits with `٬`, no unit (the unit is copy: `copy.common.toman`).
- Produces: `parseToman(input: string): number | null` — strips spaces, `٬`, `,`, `،`; accepts the three digit systems; returns `null` for empty, non-numeric, negative, non-integer, or > 1,000,000,000.

- [ ] **Step 1: Failing tests:** `formatToman(480000) === "۴۸۰٬۰۰۰"`; `formatToman(0) === "۰"`; `toLatinDigits("٤٨٠") === "480"`; `parseToman("۴۸۰٬۰۰۰") === 480000`; `parseToman("٤٨٠٠٠٠") === 480000`; `parseToman("480,000") === 480000`; `parseToman(" ۴۸۰ ۰۰۰ ") === 480000`; `parseToman("چهارصد") === null`; `parseToman("") === null`; `parseToman("-5") === null`; `parseToman("12.5") === null`.
- [ ] **Step 2:** `pnpm test src/lib` → FAIL.
- [ ] **Step 3:** Implement; `formatToman` via `Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 })`.
- [ ] **Step 4:** `pnpm test src/lib` → PASS.
- [ ] **Step 5:** Commit `feat: Persian digit and Toman helpers`.

---

## Task 4: Copy module

**Depends on:** Task 1

**Files:**
- Create: `src/copy/common.ts`, `src/copy/home.ts`, `src/copy/artist.ts`, `src/copy/checkout.ts`, `src/copy/index.ts`, `src/copy/copy.test.ts`

**Interfaces:**
- Produces: `copy` (`as const`) with keys `common` (name, brandLine, toman, nav, badge, badgeNote, buttons), `home` (hero: buyerVerse, buyerPoet, artistVerse, artistPoet, searchPlaceholder, search, occasionsLabel, occasions, spacesLabel, spaces, steps, startSelling; strip; empty), `artist` (form.*, alerts.*), `checkout` (payment.*). Strings copied **verbatim** from `ui-kit/js/copy.js` minus `kit.*`, plus `artist.form.pricePlaceholder: "۴۸۰٬۰۰۰"` (currently hard-coded in `ui-kit/js/screens.js`).

- [ ] **Step 1: Failing tests:** walk every string in `copy`; assert none contains `ي` (U+064A) or `ك` (U+0643); none contains `[0-9]`; `copy.common.brandLine === "کار دست، با امضای سازنده‌اش"`; `copy.home.hero.artistVerse === "هنر چشمهٔ زاینده است و دولت پاینده"`; `copy.home.hero.buyerVerse === "دست از طلب ندارم تا کامِ من برآید"`; `copy.common.badge === "دست‌ساز تأییدشده"`.
- [ ] **Step 2:** `pnpm test src/copy` → FAIL.
- [ ] **Step 3:** Create the files (split by screen so each stays < 150 lines).
- [ ] **Step 4:** `pnpm test src/copy` → PASS.
- [ ] **Step 5:** Commit `feat: centralized Persian copy`.

---

## Task 5: Brand marks and icons

**Depends on:** Task 2, Task 4

**Files:**
- Create: `src/components/Icon/Icon.tsx`, `src/components/Icon/paths.ts`, `src/components/Icon/Icon.test.tsx`
- Create: `src/components/Seal/Seal.tsx`, `Seal.module.css`, `Seal.test.tsx`
- Create: `src/components/Logo/Logo.tsx`, `Logo.module.css`, `Logo.test.tsx`
- Create: `public/favicon.svg` (the seal, `seal` color)

**Interfaces:**
- Produces: `type IconName = "search" | "cart" | "user" | "image" | "check" | "warn" | "error" | "no" | "back" | "bowl" | "earring" | "cloth" | "candle"`; `<Icon name size? />` (decorative, `aria-hidden`).
- Produces: `<Seal label?: string; tone?: "seal" | "ink" | "paper" />` — geometry exactly as `ui-kit/js/icons.js` `seal`; with `label` it is `role="img"`, without it `aria-hidden`.
- Produces: `<Logo variant?: "lockup" | "wordmark"; tone?: "ink" | "paper" />` — wordmark text `copy.common.name`, seal to its visual left (RTL order), min wordmark width 80px.

- [ ] **Step 1: Failing tests:** `Icon` renders an `svg` with `aria-hidden="true"`; `Seal` with `label` has `role="img"` and that accessible name; `Logo` lockup contains the text «دستینه» and one `Seal`; `tone="paper"` sets the paper class.
- [ ] **Step 2:** run → FAIL. **Step 3:** implement. **Step 4:** run → PASS.
- [ ] **Step 5:** Commit `feat: logo, seal and icon components`.

---

## Task 6: Button

**Depends on:** Task 2, Task 5

**Files:** `src/components/Button/Button.tsx`, `Button.module.css`, `Button.test.tsx`

**Interfaces:**
- Produces: `type ButtonVariant = "primary" | "outline" | "text" | "artist" | "artistOutline"`; `<Button variant? (default "primary") block? icon?: IconName href? …nativeButtonProps />` — renders `<a>` when `href` is given, else `<button type="button">`.

- [ ] **Step 1: Failing tests:** default renders `<button type="button">` with the primary class; `href` renders a link with the same classes; `disabled` sets `disabled` and the disabled style; `icon` renders an `Icon` before the label; `axe` reports no violations for each variant.
- [ ] **Step 2–4:** FAIL → implement from `ui-kit/css/controls.css` (min-height 44px, radius `--r-control`, hover tokens, focus rules incl. `.onDark` parent) → PASS.
- [ ] **Step 5:** Commit `feat: Button`.

---

## Task 7: Form fields

**Depends on:** Task 3, Task 6

**Files:** `src/components/Field/Field.tsx`, `Field.module.css`, `Field.test.tsx`; `src/components/PriceInput/PriceInput.tsx`, `PriceInput.test.tsx`; `src/components/UploadDrop/UploadDrop.tsx`, `UploadDrop.module.css`, `UploadDrop.test.tsx`

**Interfaces:**
- Produces: `<Field id label hint? error? optional? children />` — wires `aria-describedby` to hint/error ids and `aria-invalid` when `error`; error renders `Icon name="error"` + text.
- Produces: `<PriceInput id value: number | null onChange(value: number | null) />` — `inputmode="numeric"`, shows `formatToman(value)` on blur, uses `parseToman`; exposes `error` from `copy.artist.form.priceError` when the raw text is non-empty and unparsable.
- Produces: `<UploadDrop id label onFiles(files: File[]) accept="image/*" />` — keyboard-operable label, drag-and-drop.

- [ ] **Step 1: Failing tests:** `Field` with `error` → input has `aria-invalid="true"` and is described by the error; `PriceInput` typing «۴۸۰۰۰۰» then blur shows «۴۸۰٬۰۰۰» and calls `onChange(480000)`; typing «چهارصد» shows the price error and calls `onChange(null)`; `UploadDrop` calls `onFiles` on file input change.
- [ ] **Step 2–4:** FAIL → implement → PASS.
- [ ] **Step 5:** Commit `feat: Field, PriceInput, UploadDrop`.

---

## Task 8: Search and chips

**Depends on:** Task 6

**Files:** `src/components/SearchBar/SearchBar.tsx`, `SearchBar.module.css`, `SearchBar.test.tsx`; `src/components/ChipGroup/ChipGroup.tsx`, `ChipGroup.module.css`, `ChipGroup.test.tsx`

**Interfaces:**
- Produces: `<SearchBar id onSearch(query: string) />` — `role="search"` form, visually hidden label `copy.home.hero.search`, placeholder `copy.home.hero.searchPlaceholder`, primary submit button; trims, ignores empty.
- Produces: `<ChipGroup label items: string[] selected?: string[] onToggle(item: string) surface?: "paper" | "sand" />` — chips are `<button aria-pressed>`, min-height 44px; on `sand` borders use `stone`.

- [ ] **Step 1: Failing tests:** submitting «  کاسه  » calls `onSearch("کاسه")`; empty submit does not call it; clicking a chip calls `onToggle` and reflects `aria-pressed`; the group has an accessible name from `label`.
- [ ] **Step 2–4:** FAIL → implement → PASS.
- [ ] **Step 5:** Commit `feat: SearchBar and ChipGroup`.

---

## Task 9: Badge, ProductCard, ArtistCard

**Depends on:** Task 3, Task 5

**Files:** `src/types/listing.ts`; `src/components/VerifiedBadge/*`; `src/components/ProductCard/*`; `src/components/ArtistCard/*` (each `.tsx`, `.module.css`, `.test.tsx`)

**Interfaces:**
- Produces in `src/types/listing.ts`: `interface Artist { id: string; name: string; craft: string; city: string; verified: boolean; signatureUrl?: string }`; `interface Listing { id: string; title: string; price: number; artist: Artist; image?: { src: string; alt: string }; placeholderIcon?: IconName }`.
- Produces: `<VerifiedBadge />` — seal + `copy.common.badge`; a disclosure button reveals `copy.common.badgeNote`.
- Produces: `<ProductCard listing href />` — media (image or placeholder icon), title, «name · city», badge only when `artist.verified`, price as `formatToman` + `copy.common.toman` wrapped in `<bdi>`.
- Produces: `<ArtistCard artist />` — photo placeholder, name, craft · city, signature image or the name in `--font-mark` when `signatureUrl` is absent.

- [ ] **Step 1: Failing tests:** verified artist shows the badge, unverified does not; price renders «۴۸۰٬۰۰۰» inside a `bdi`; a 120-character title renders fully (no `text-overflow: ellipsis` class) and the title element has `overflow-wrap: anywhere`; a title with Latin text («کاسه‌ی Studio K») keeps the price node separate from the title node; badge disclosure toggles `aria-expanded` and shows the note; `ArtistCard` without `signatureUrl` renders the name in the signature slot.
- [ ] **Step 2–4:** FAIL → implement from `ui-kit/css/content.css` → PASS.
- [ ] **Step 5:** Commit `feat: VerifiedBadge, ProductCard, ArtistCard`.

---

## Task 10: Feedback and editorial components

**Depends on:** Task 5, Task 6

**Files:** `src/components/Alert/*`, `src/components/EmptyState/*`, `src/components/Steps/*`, `src/components/Verse/*`

**Interfaces:**
- Produces: `<Alert tone: "success" | "warning" | "error" title body? />` — icon per tone, `role="status"` (`role="alert"` for error).
- Produces: `<EmptyState text actions?: ReactNode />` on `sand`.
- Produces: `<Steps items: string[] tone?: "seal" | "indigo" />` — ordered list, Persian counters.
- Produces: `<Verse text poet mode: "hero" | "quiet" />` — `blockquote` + `cite`; `hero` uses H1 size in `ink`, `quiet` uses Verse style in `stone`.

- [ ] **Step 1: Failing tests:** each `Alert` tone renders its icon and the right role; `Steps` renders an `ol` with N `li`; `Verse` renders the poet in `cite`; axe passes for all four.
- [ ] **Step 2–4:** FAIL → implement → PASS.
- [ ] **Step 5:** Commit `feat: Alert, EmptyState, Steps, Verse`.

---

## Task 11: Homepage and payment-unavailable page

> Superseded for `/`: the two-half homepage became the chooser (F-01) plus landings (F-02, F-03) — see [PLAN-landings.md](PLAN-landings.md).

**Depends on:** Tasks 5–10

**Files:**
- Create: `src/fixtures/listings.ts` (the four kit samples, marked fictional), `src/components/SiteHeader/*`, `src/components/HomeHero/*`, `src/components/ListingStrip/*`
- Create: `src/app/page.tsx`, `src/app/checkout/unavailable/page.tsx`, `src/app/not-found.tsx`
- Test: `e2e/home.spec.ts`, `e2e/checkout-unavailable.spec.ts`

**Interfaces:**
- Consumes: all components above; `copy.home`, `copy.checkout`.
- Produces: routes `/` and `/checkout/unavailable`; `<HomeHero onSearch />` (two halves: buyer `paper`, artist `indigo-tint`; side by side ≥ 760px, stacked buyer-first below).

- [ ] **Step 1: Failing e2e (Given/When/Then)** `e2e/home.spec.ts`:
  - Given `/` at 1280px, Then both verses, the search field and «فروش را شروع کنید» are visible without scrolling.
  - Given `/` at 390px, Then the buyer half is above the artist half.
  - When the user presses Tab from the page start, Then focus reaches the search field, every occasion chip and «فروش را شروع کنید», each with a visible outline.
  - Then the page has exactly one `seal` primary and one `indigo` primary (hero exception), counted by class.
  `e2e/checkout-unavailable.spec.ts`: Given `/checkout/unavailable`, Then the title «پرداخت آنلاین هنوز فعال نیست» shows, «بازگشت به سبد» links back, and no verse is present.
- [ ] **Step 2:** `pnpm e2e` → FAIL.
- [ ] **Step 3:** Implement components and pages; `not-found.tsx` reuses the notice layout.
- [ ] **Step 4:** `pnpm e2e` → PASS.
- [ ] **Step 5:** Commit `feat: homepage and payment-unavailable page`.

---

## Task 12: Quality gate

**Depends on:** Task 11

**Files:** `e2e/a11y.spec.ts`, `e2e/layout.spec.ts`; Modify: `spec/TECHNICAL-SPEC.md` §7 (pinned versions), `spec/PLAN.md` (tick progress)

- [ ] **Step 1: Failing e2e:** axe (`@axe-core/playwright`) reports zero violations on `/` and `/checkout/unavailable`; at widths 320, 390, 768, 1280 `document.documentElement.scrollWidth <= innerWidth`; with requests to font files aborted (`page.route("**/*.woff2", r => r.abort())`), the hero heading is still visible and has non-zero size.
- [ ] **Step 2:** run → fix any failures in the owning component (not in the test).
- [ ] **Step 3:** `pnpm verify && pnpm build && pnpm e2e` → all PASS.
- [ ] **Step 4:** Fresh-session agent review of the branch against the specs; update specs with anything learned.
- [ ] **Step 5:** Commit `test: accessibility and layout gate for phase 1`.

**Acceptance Criteria:**
- [ ] All Phase 1 tasks ticked; `pnpm verify`, `pnpm build`, `pnpm e2e` green.
- [ ] No file over 150 lines of code; no runtime third-party request.

---

## Parallelization Opportunities

| Group | Tasks | After |
|---|---|---|
| A | 2, 3, 4 | 1 |
| B | 5 | 2, 4 |
| C | 6, 9 | 5 (9 also needs 3) |
| D | 7, 8, 10 | 6 (7 also needs 3) |
| E | 11 | 5–10 |
| F | 12 | 11 |

---

## Later phases (as built — each got its own plan)

- **Landings** (`PLAN-landings.md`): chooser at `/`, `/shop` and `/sell`, remembered path.
- **Phase 2** (`PLAN-phase2.md`): catalog, search and browse, product and artist pages, cart, report a listing.
- **Phase 3** (`PLAN-phase3.md`): phone sign-in, first work, dashboard (works only).
- **Phase 4** (`PLAN-phase4.md`): verification by sample, team tools, occasion pages, error page.
- **Phase 5** (`PLAN-phase5.md`): clean basket, delivery addresses at checkout, confirm dialogs and toasts, product quantity, `/shop` first screen.
- **Phase 6** (`PLAN-phase6.md`): select and field focus, a verse per occasion, sample catalog with photos, the artist's story step, prototypes and the spacing spec.
- **Still blocked until online payment:** orders, reviews (F-14), managed shipping (F-16), commission and payouts (F-17). The decided terms (two plans, monthly wallet settlement, 7-day returns) are already on `/sell`.
