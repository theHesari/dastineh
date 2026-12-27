# Dastineh (دستینه) — Technical Specification

> How the product must behave technically: non-functional requirements and architecture decisions. No implementation details.
> What we build: [Product Spec](PRODUCT-SPEC.md). Identity: [Brand Spec](BRAND-SPEC.md).

Status: draft v0.2 · Last updated: 2026-12-27

Wording: **MUST** = required, **SHOULD** = expected unless a recorded decision says otherwise, **MAY** = optional.

---

## 1. Overall Technical Requirements
1. The UI MUST be right-to-left (RTL) Persian throughout, including layout mirroring, icons with direction, and form alignment.
2. The UI MUST be mobile-first and fully responsive from 320px to wide desktop.
3. Design tokens (color, type, spacing, radius) MUST come from the [Brand Spec](BRAND-SPEC.md) and be defined in one place (`src/tokens/tokens.css`), so components never hard-code values.
4. Numbers, prices and dates MUST be shown with Persian digits; prices in Toman; dates in the Solar Hijri (Jalali) calendar.
5. Light mode only for v1. Dark mode MAY be added later with its own verified contrast table.

## 2. Accessibility
1. MUST meet **WCAG 2.2 AA**.
2. Text contrast MUST use only the pairs verified in Brand Spec §5.
3. Every interactive element MUST have a visible focus state (Brand Spec §5 rule 4) and be keyboard reachable.
4. Touch targets MUST be at least 44×44px.
5. Status and errors MUST NOT rely on color alone.
6. Images of products MUST have meaningful alt text (artists are prompted for it; a sensible default is generated from the title).

## 3. Performance
1. Homepage and product pages SHOULD reach Largest Contentful Paint ≤ 2.5s on a mid-range phone over a typical Iranian 4G connection.
2. Product images MUST be served in modern formats at responsive sizes and lazy-loaded below the fold. Built with `next/image` (Phase 7): cards and thumbnails lazy with `sizes`, the product page photo with `priority`.
3. Fonts: Vazirmatn MUST be self-hosted and subset; text MUST remain visible while fonts load. Fonts come from npm (@fontsource); digits use IBM Plex Sans Arabic through a digits-only face (`src/tokens/digits.css`, 2026-12-26: owner choice).

## 4. Availability in Iran
1. The site MUST work without depending on services commonly blocked or unreliable in Iran (e.g. Google Fonts, Google Maps, foreign CDNs at runtime). All runtime assets SHOULD be self-hosted or on providers reachable from Iran.
2. When payments go live, they MUST use an Iranian payment gateway (Shaparak-connected). **v1 has no payment gateway** — the pay action routes to an explanation page (Product Spec §E.3).
3. Sign-in MUST work with an Iranian mobile number + one-time SMS code.
   - **No SMS provider yet.** In development mode only, the one-time code is shown on screen instead of sent. This MUST be impossible to enable in production: the code is shown only when `DEV_OTP=on` (set by `npm run dev`) and never when `NODE_ENV=production`; off by default.

## 5. Security & Privacy
1. All traffic MUST use HTTPS.
2. One-time codes (5 digits, stored hashed) MUST expire (≤ 2 minutes) and be rate-limited per number and per IP (at most 3 codes per number per 10 minutes and 10 per IP per hour; a new code cancels the previous one). Each guess claims an attempt atomically (5 per code) and wrong guesses are capped per number across codes (10 per hour). The client IP comes from the rightmost `X-Forwarded-For` entry only when `TRUST_PROXY=1` (deployed behind our own proxy); otherwise the header is ignored.
   - Post-sign-in redirects accept only same-site paths (no control characters or backslashes; origin re-checked).
   - Sessions last 30 days: an `httpOnly`, `SameSite=Lax` cookie (`Secure` in production) whose token is stored only as a hash.
3. Personal data (phone, address, payout details) MUST be visible only to the owner and, where needed for an order, to the other party of that order, and to the Dastineh team in the admin app (users, artists and orders lists show phone numbers; orders show the delivery city) (changed 2026-12-27: the admin app shows phones to the team). Every address query is scoped to the signed-in owner; an id from another account is simply not found (up to 10 addresses per user).
4. Payout details MUST be stored encrypted and never shown in full after entry.
5. Uploaded images MUST be validated (type, size) and stripped of location metadata. Work photos (2026-12-25): up to 8 MB and 40 megapixels; the real format is checked (JPEG, PNG or WebP, not the claimed type); sharp rotates, resizes to fit 1600px and re-encodes to WebP, which drops EXIF/GPS. Files go to local `uploads/` (`UPLOAD_DIR`) under random names and are served at `/media/<uuid>.webp`, which accepts no other name. Local disk is a shortcut: move to the Iranian cloud's object storage before launch.

## 6. Trust & Moderation
1. Products MUST NOT be publicly listed until they pass the publishing rules (required fields present). Verification («دست‌ساز تأییدشده») is a separate, admin-granted status.
2. Listing reports MUST be queued for admin review with the reporter's reason. The team can dismiss a report or hide the work; a hidden work is not public anywhere.
3. No ad or paid-placement system exists in v1.
4. Team role (2026-12-26): the Dastineh team is users with `role = 'team'`, granted with `npm run team:add -- <mobile>` or by a team member in «تیم» (`/admin/team`, F-21.R16; changed 2026-12-27) to someone who has signed in once; a member can take others off the team, never themselves. Team actions are written to `activity_log` (F-21.R12). The team works in the admin app at `/admin/*` (F-21; `/team` is gone). On the public port `/admin` and `/team` answer exactly like a missing page (404 status and body); on the admin port a signed-out visitor (or an expired session) is sent to `/sign-in?next=…` and a signed-in non-team user gets the missing page. Checked in the request proxy and again on each admin page (`requireTeam`) (changed 2026-12-27: /team → /admin).

## 7. Tech Stack & Architecture
Decisions (one line each, with reason):
- Frontend — **React component library + Next.js** (2026-12-25; pinned: Next.js 16.5.3, React 19.3.1, TypeScript 5, ESLint 10, Vitest 5, Playwright 1.66; fonts via @fontsource): server-rendered product pages for fast first load and search visibility; components consume Brand Spec tokens.
- Client state — **Zustand** (persisted cart, toasts and confirm dialogs) and **TanStack Query** (server data fetched from the browser, e.g. fresh cart prices) (2026-12-25, owner request). **TanStack Table** for the team's tables (2026-12-26).
- Backend / data store — **Node.js (TypeScript) + PostgreSQL** (2026-12-25): one language across the stack; relational data for orders, payouts, inventory. Accessed with the `postgres` client (one pool per server process, `DATABASE_URL`), plain SQL, no ORM (§11).
- Images — **sharp** (2026-12-25) for checking and re-encoding uploads (§5.5); a direct dependency in `package.json` since Phase 7 (it also powers `next/image`).
- Tests (2026-12-25) — **Vitest** with Testing Library and vitest-axe for units and database tests (against `dastineh_test`, one file at a time); **Playwright** with axe for end-to-end tests against a production build. `npm run verify` = lint + typecheck + unit tests.
- Hosting — **Iranian cloud** (2026-12-25), provider TBD, leaning Liara: reachable inside Iran, satisfies §4.
- Payment gateway — **none in v1** (2026-12-25).
- SMS provider — **none yet** (2026-12-25); dev mode shows the code on screen (§4.3).

## 8. Code Organization
1. Concerns MUST be separated; each kind of code lives in its own place:
   - **types** — shared TypeScript types and domain models, no logic;
   - **api** — all data access (HTTP clients, server actions, queries); components never fetch directly;
   - **components** — presentational UI only, driven by props; one component per file;
   - **features / hooks** — state and behavior that connect api to components;
   - **db** — the database client, seed and sample data; only api (and scripts) read it;
   - **lib** — small pure helpers (digits, money, phone, paths), usable from any layer;
   - **tokens** — design tokens mirroring the Brand Spec (`src/tokens/tokens.css`), the only source of colors, type, spacing and radii;
   - **copy** — all user-facing Persian strings in one place (`src/copy`), so copy can be reviewed (see Brand Spec §3) without reading code. Guarded by `tests/guardrails/copy-only.test.ts`: no Persian text in `.tsx` files outside `src/copy` (comments ignored).
2. **No file may exceed 150 lines of code** (blank lines and comments excluded). Enforced by ESLint `max-lines` (`max: 150, skipBlankLines: true, skipComments: true`) on `src/`, `tests/` and `e2e/`, and checked by `tests/guardrails/max-lines.test.ts`. Generated files, lockfiles and specs are exempt. A file nearing the limit is split by responsibility, not by arbitrary cut.
3. Dependencies point one way: components → tokens/copy/types/lib; features → api/types/components/copy/lib; api → db/types/lib; routes (`src/app`) compose features and may read api. Never the reverse. Guarded by `tests/guardrails/layers.test.ts`: components never import features, api or db.

## 9. Remembered path (chooser)
1. The choice is stored in a first-party cookie `dastineh_path` with value `shop` or `sell` only — no personal data; `Max-Age` one year, `SameSite=Lax`, `Path=/`, `Secure` in production.
2. Doors and switch links go through `/go/shop` and `/go/sell`, which set the cookie and redirect (303) to the landing. Any other value is ignored and redirects to `/`.
3. A request proxy (`src/proxy.ts`) redirects `/` (307) to the remembered landing when the cookie holds a valid value; otherwise `/` serves the chooser. Only `/` is redirected; direct visits to `/shop` and `/sell` are never redirected.
4. The chooser and both landings stay statically rendered (their data sits in Suspense, §10.4); reading the cookie happens only in the proxy.
5. Works without JavaScript (plain links and server redirects).
6. Links to `/go/*` MUST NOT be prefetched (`prefetch={false}`): a prefetch is a GET and would silently change the remembered path.
7. **Currently switched off** (2026-12-25, owner testing): the redirect runs only when `REMEMBER_PATH=on`. The cookie is still set. Turn on before launch.

## 10. Navigation without full page loads
1. No click on any link or button may reload the whole page (owner request, 2026-12-25). Internal links MUST use `next/link`; GET forms (search, filters) MUST use `next/form` (on `/search` they are intercepted and update in place, §10.6); writes go through Server Actions or TanStack Query mutations.
2. Pages stay server-rendered (fast first load, readable by search engines); only navigation and updates happen in the browser.
3. Guarded by `e2e/no-reload.spec.ts`, which walks the buyer and artist journeys and fails on any full page load.
4. **Cache Components** (2026-12-25): `cacheComponents` and `partialPrefetching` are on in `next.config.ts`. Each page is a prerendered shell; runtime data (session, cookies, database reads) renders inside `<Suspense>` with a fallback that keeps the layout's height.
5. Server Actions accept bodies up to 9 MB, so a work photo (8 MB) and its fields fit (§5.5).
6. Only opening a work animates (React `<ViewTransition>`, React 19.3, no Next flag since 16.3): card links carry `transitionTypes={["open-work"]}`; card and product photos share the name `work-<id>` (`share="morph"`, `default="none"`); CSS fades the old root only for that type, and every other page change has no animation. A capture click listener (`src/features/works/opening.ts`, Zustand) remembers the card's loaded photo so the product page's Suspense fallback and the photo slot can show it at once; `RevealDetails` sits directly inside the Suspense boundary (React animates `enter` only on the outermost new element). One element per page per name: card grids set `morph`, secondary lists do not. `/search` updates in place (F-05.R15): `history.pushState` + `useSearchParams` + TanStack Query over the `loadSearch` Server Action.

7. **Admin app** (F-21): the same build served a second time with `ADMIN_SITE=on`. Scripts (`package.json`): `npm run dev` (public site, 3000, `DEV_OTP=on`), `npm run admin` (admin, 3001, `DEV_OTP=on`), `npm run start` / `npm run admin:start` (production, 3000 / 3001 from one `next build`); e2e builds once and starts the public site on 3100 and the admin on 3101 (`playwright.config.ts`). `src/proxy.ts` runs on every page (matcher excludes `_next/`, `media/`, `samples/`, `illustrations/`, `icon.svg`, `favicon.ico`): on the admin port `/sign-in` passes, `/admin/*` needs a team session (§6.4) and every other path redirects to `/admin`; on the public port `/admin` and `/team` are not found, and `/works/<id>`, `/artists/<id>` and `/occasions/<slug>` are looked up first (`pageExists`, `src/api/exists.ts`: a work that exists and is not hidden, an artist, an active occasion) — a missing one is rewritten to the not-found page with status 404 before the page streams (F-06.R7, F-07.R13, F-19.R10; changed 2026-12-27: before, Cache Components streamed the not-found content with status 200). So every such page costs one database query in the proxy. Links from the admin to public pages (an artist, a work) use `NEXT_PUBLIC_SITE_URL` (`src/lib/publicUrl.ts`, default `http://localhost:3000`; e2e sets `http://localhost:3100`), set at build time; the production value is not set yet (deferred by the owner). Admin CSV exports are route handlers under `/admin/export/<kind>` (F-21.R19), guarded by the proxy and `requireTeam`. Development uses a separate `distDir` (`.next-admin`) because two `next dev` servers cannot share one. Other scripts: `npm run db:reset` (rebuild and seed the dev database, `scripts/db.mts`), `npm run team:add -- <mobile>` (§6.4).

## 11. Data model and migrations
1. The schema is plain SQL in `db/migrations`, applied in order; `npm run db:reset` rebuilds and seeds the development database.
   - `001_catalog` — categories, occasions, artists, works (price in Toman, > 0; stock ≥ 0; search text with a no-space copy for compounds typed without a half-space), work occasions, reports (one per work and reporter).
   - `002_auth` — users (unique phone), one-time codes, sessions; photo alt text on works; artists linked to users.
   - `003_team` — the team role, verification requests (`requested`, `reviewing`, `approved`, `declined`, with a reason), hidden and featured works, resolved reports, occasion switches.
   - `004_addresses` — delivery addresses per user (10-digit postal code).
   - `005_artist_story` — artist photo; the story is at most 1,200 characters.
   - `006_wishes` — buyers' requests (F-02.R13) and artists' questions (F-03.R14), `kind` `wish`|`question`: text 2–300 characters, optional mobile `09xxxxxxxxx`, anonymous requester id (capped at five a day), closed by the team (`done_at`).
   - `007_orders` — `artists.plan` (`studio`|`pro`, default `studio`); `orders` (buyer, status `awaiting_payment` by default, `paid`, `shipped`, `delivered`, `cancelled`, `returned`; the delivery address copied in; total in Toman ≥ 0; `created_at`, `paid_at` (set when payment is recorded), `updated_at`) and `order_items` (work and artist kept as `set null` if deleted, title, price > 0, quantity 1–99, `commission_pct` as it was: Studio 10, Pro 4, `src/lib/plans.ts`). An order is written when the buyer presses «پرداخت» (`placeOrder`, `src/api/orders.ts`; Product Spec §E.3).
   - `008_operations` (2026-12-27) — `plan_changes` (artist, plan, `changed_at`, `changed_by`; each existing artist starts on their plan at the migration) drives subscription income (F-17.R13); `order_events` (order, status, `at`, `actor_id`; each existing order gets one row at its status and creation time) is an order's history (F-21.R13); `activity_log` (actor, `kind` `order`|`work`|`verification`|`report`|`message`|`occasion`|`team`|`plan`, action, target id, `at`) (F-21.R12); `wishes.reply` (≤ 500 characters) and `wishes.done_by` (F-21.R17); `reports.resolved_by` (F-21.R18). People's ids are kept as `set null` when a user is deleted.
2. Sample data (development and tests only, 2026-12-26): fictional artists and their stories with Unsplash photos in `public/samples/`, credited in `public/samples/CREDITS.md`. Seeding is idempotent. Sample business data (F-21.R11, 2026-12-27): `seed()` ends with `seedBusiness()` (`src/db/seedBusiness.ts`, data in `src/db/sample/business.ts`): artist plans and plan history (`seedPlanHistory`: every artist on Studio from 70 days ago, the sample Pro artists on Pro from 30 days ago), sample buyers, orders across all statuses over recent weeks with their history (one step a day from creation to the order's status, in `order_events`), open verifications, reports and wishes. It runs on every reset (`npm run db:reset`, the e2e global setup, the Vitest global setup) and only when `orders` is empty.

## Open Questions
- Iranian cloud provider (ArvanCloud, Liara, …).
- SMS/OTP provider (e.g. Kavenegar).
- Shipping carrier integration for Dastineh-managed pickup and delivery (Post, Tipax, courier) — API and pickup scheduling.
