# Phase 2 Implementation Plan — Catalog and buyer journey

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Status:** done — merged 2026-12-25 (`c222249`). The cart grouped by artist was later replaced by one flat list (Phase 5).

**Goal:** Real data behind the buyer side: search and browse (F-04, F-05), product page (F-06), artist page (F-07), cart (F-08), cart → payment-unavailable (F-09), report a listing (F-15).

**Architecture:** PostgreSQL via the `postgres` client (tagged SQL, no ORM). Plain SQL migrations in `db/migrations`, a seed from the fixtures. All reads in `src/api/*` (server-only functions called by server components); writes via Server Actions. The cart lives in the browser (`localStorage`) — no account needed until checkout (F-09).

**Tech Stack:** Phase 1 stack + `postgres` (porsager) + `server-only`. Local Postgres 15; databases `dastineh` (dev) and `dastineh_test` (tests).

**Spec:** features F-04, F-05, F-06, F-07, F-08, F-09, F-15; Technical Spec §5, §8.

## Global Constraints
- All Phase 1 constraints (PLAN.md) apply: 150 lines/file, copy only in `src/copy`, tokens only, WCAG AA, 44px targets, RTL, Persian digits and Toman.
- Dependency direction (Tech §8.3): pages → features/components; `src/api` → `src/db` + `src/types`; components never import `src/api`.
- `DATABASE_URL` from env; tests use `DATABASE_URL_TEST`. No secrets committed.
- Search normalises Arabic ي/ك to Persian ی/ک and strips ZWNJ/diacritics on both the query and the stored text (F-04).
- Results: newest first, 24 per page (F-05 decisions).
- New Persian strings: one translation-quality review batch before the gate task.

## Review Focus
1. Query typed with Arabic ي/ك, ZWNJ or extra spaces finds the same works as the clean query. → Task 2.
2. `?page=` beyond the last page, `?occasion=unknown`, `?category=` empty → valid page with zero-result state, never a 500. → Task 3.
3. `/works/<missing id>` and `/artists/<missing id>` → 404 page (F-20). → Tasks 4, 5.
4. Cart with a work that no longer exists or changed price → shown removed/updated, totals correct. → Task 6.
5. Report submitted twice quickly → one stored report, one confirmation. → Task 7.

---

## Task 1: Database, migrations, seed
**Files:** `src/db/client.ts`, `db/migrations/001_catalog.sql`, `scripts/migrate.ts`, `scripts/seed.ts`, `src/db/catalog.test.ts`; `.env.example`.
**Schema:** `categories(slug pk, name)`, `occasions(slug pk, name)`, `artists(id pk, name, craft, city, bio, verified, signature_url)`, `works(id pk, artist_id fk, title, price int > 0, category_slug fk, description, materials, dimensions, stock int, image_url, placeholder_icon, published_at)`, `work_occasions(work_id, occasion_slug)`, `reports(id, work_id fk, reason, created_at, unique(work_id, reason, fingerprint))`; search column `works.search_text` (normalised title + artist name).
- [ ] Failing test: after `migrate` + `seed` on the test DB, 4 works, 3 occasions, 3 categories exist; `price` CHECK rejects 0.
- [ ] Implement; scripts `npm run db:migrate`, `npm run db:seed` → test passes → commit `feat(F-04): database, migrations and seed`.

## Task 2: Catalog API
**Files:** `src/lib/normalize.ts`, `src/api/works.ts`, `src/api/artists.ts`, `src/api/taxonomy.ts`, tests beside them.
**Produces:** `normalizeFa(s: string): string`; `searchWorks({ q?, occasion?, category?, minPrice?, maxPrice?, page? }): Promise<{ works: Listing[]; total: number; page: number; pages: number }>`; `getWork(id): Promise<WorkDetail | null>`; `listRecentWorks(limit: number): Promise<Listing[]>`; `getArtist(id): Promise<ArtistDetail | null>`; `listOccasions()`, `listCategories()`: `Promise<{ slug: string; name: string }[]>`. Types in `src/types/listing.ts` (`WorkDetail`, `ArtistDetail`).
- [ ] Failing tests: `normalizeFa("كاسه‌ي")` equals `normalizeFa("کاسه ی")`; search «كاسه» finds the bowl; occasion `yalda` filter; category filter; price range; page 99 → empty works, valid `pages`; unknown occasion → empty.
- [ ] Implement → pass → commit `feat(F-04,F-05): catalog API`.

## Task 3: Search and browse page `/search` (F-04, F-05)
**Files:** `src/app/search/page.tsx`, `src/components/ResultsGrid/*`, `src/components/FilterBar/*`, `src/components/Pager/*`; update `ShopHero` chips to `occasion`/`category` params and `/shop` strip to `listRecentWorks(4)`; `e2e/search.spec.ts`.
- [ ] Failing e2e: F-04.UC1 zero results shows the empty state with ≥ 2 suggestions; F-05.UC1 tap «یلدا» on `/shop` → Yalda works, add to cart reachable in ≤ 3 taps; filters combine via URL; pager.
- [ ] Implement → pass → commit `feat(F-04,F-05): search and browse page`.

## Task 4: Product page `/works/[id]` (F-06)
**Files:** `src/app/works/[id]/page.tsx`, `src/components/WorkDetail/*`, `e2e/work.spec.ts`.
- [ ] Failing e2e: title, price, details, maker link, badge with explanation (verified), one `seal` primary «افزودن به سبد», quiet report link (F-15); missing id → 404.
- [ ] Implement → pass → commit `feat(F-06): product page`.

## Task 5: Artist page `/artists/[id]` (F-07)
**Files:** `src/app/artists/[id]/page.tsx`, reuse `ArtistCard` + `ResultsGrid`; `e2e/artist.spec.ts`.
- [ ] Failing e2e: name, craft · city, signature or name fallback, badge explanation when verified, their works; missing id → 404.
- [ ] Implement → pass → commit `feat(F-07): artist page`.

## Task 6: Cart (F-08) and cart → payment-unavailable (F-09)
**Files:** `src/features/cart/store.ts` (localStorage, `useSyncExternalStore`), `src/features/cart/useCart.ts`, `src/components/AddToCart/*`, `src/components/CartView/*`, `src/app/cart/page.tsx`, `src/api/works.ts#getWorksByIds`, header cart count; tests `store.test.ts`, `e2e/cart.spec.ts`.
**Ruling to ledger:** with no orders and sign-in in Phase 3, «ادامه‌ی خرید» goes straight to `/checkout/unavailable`; the address step waits for payments.
- [ ] Failing tests: add/remove/quantity 1–99; grouped by artist; total in Toman; stale item removed and price refreshed from the server; cart survives reload; «ادامه‌ی خرید» → payment-unavailable with cart intact.
- [ ] Implement → pass → commit `feat(F-08,F-09): cart`.

## Task 7: Report a listing (F-15)
**Files:** `src/app/works/[id]/report/actions.ts` (Server Action), `src/components/ReportListing/*`; tests.
- [ ] Failing tests: one-step reason choice stores a report; duplicate submit stores one; confirmation shown; reasons from copy.
- [ ] Implement → pass → commit `feat(F-15): report a listing`.

## Task 8: Copy review and quality gate
- [ ] All new strings through translation-quality review; apply.
- [ ] e2e a11y + layout (no horizontal scroll 320–1920) on `/search`, `/works/[id]`, `/artists/[id]`, `/cart`.
- [ ] `npm run verify`, `npm run build`, `npx playwright test e2e` green; update feature specs' acceptance checkboxes; fresh final review.

## Parallelization
| Group | Tasks | After |
|---|---|---|
| A | 1 | — |
| B | 2 | 1 |
| C | 3, 4, 5, 7 | 2 |
| D | 6 | 4 |
| E | 8 | all |
