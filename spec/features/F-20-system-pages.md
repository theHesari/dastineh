# F-20 System pages

**Status:** built (not-found, error, payment unavailable, empty cart drawing) · **Phase:** 1 (error page Phase 4) · **Depends on:** — · **Used by:** F-08, F-09, F-18, F-19

## 1. Summary
Calm full-page messages for when something is missing or goes wrong: the not-found page, the error page and the payment-unavailable notice. All share one Notice layout with a hand-drawn illustration, so a dead end always looks the same, stays polite and offers a way on. The empty cart uses the same family of drawings.

## 2. Definitions
- **Notice** — the shared layout: an illustration, title, short explanation and actions kept close together (`src/components/Notice`); spacing per Brand §8.1 "System pages".
- **illustrations** — Open Doodles (CC0, `public/illustrations/LICENSE.txt`) recoloured to `ink` lines and `sand` fill, self-hosted in `public/illustrations/`, decorative (`alt=""`): `lost` not-found, `spill` error, `waiting` payment-unavailable (all via `Notice`), `unboxing` empty cart (via `EmptyState`).
- **not-found page** — shown for any unknown address, and for pages that must look missing (inactive occasions, hidden works, unknown artists). (changed 2026-12-27: on the public port `/admin/*` and `/team/*` answer with it (`src/proxy.ts` rewrites them to a path that doesn't exist); on the admin port signed-in non-team users get it for `/admin/*`, F-21.R1.)
- **error page** — shown when a page fails unexpectedly (`src/app/error.tsx` → `src/features/app/ErrorNotice.tsx`).
- **payment-unavailable page** — see F-09/payment-unavailable page; uses the Notice layout.
- **empty cart** — the cart and checkout with nothing in them (F-08, F-09).

## 3. Users and entry points
- Anyone: an unknown URL (not-found), a failing page (error), «پرداخت» in checkout once the order is recorded (F-09.R12), an empty cart or checkout (F-08, F-09).

## 4. Requirements
- **F-20.R1** The not-found page MUST show the site header and the Notice with `common.notFound` title and body, and one primary action back to `/`.
- **F-20.R2** The error page MUST use the same Notice layout with the site header and offer a way back: «تلاش دوباره» (primary, calls Next's `retry()`) and a ghost link «بازگشت به صفحه‌ی اصلی» to `/`.
- **F-20.R3** The payment-unavailable page MUST use the same Notice layout (Product §E.4: styled like the 404 page): «بازگشت به سبد» (primary, to `/cart`) and «ادامه‌ی گشت‌وگذار» (ghost, to `/`).
- **F-20.R4** No verse on any system page (Brand §4 rule 3: never in error messages or payment).
- **F-20.R5** Each system page has one primary action (Brand §5 rule 1); others are ghost or text style.
- **F-20.R6** System pages MUST pass axe with no violations and have no horizontal scroll from 320px (Tech §2, Brand §8).
- **F-20.R7** Errors MUST NOT rely on color alone (Brand §5 rule 7).
- **F-20.R8** Each system page MUST show its Open Doodles drawing above the title; drawings appear only on system pages and the empty cart, never on product or verse pages (Brand "Occasion pages (decided)", system-page drawings).
- **F-20.R9** The empty cart and empty checkout MUST show the `unboxing` drawing, «سبد خریدتان خالی است.» and a ghost link «دیدن کارها» to `/shop`.
- **F-20.R10** Drawing, title, text and actions MUST sit close together under `--page-top` (Brand §8.1 "System pages" row; not duplicated here).

## 5. Use cases
- **F-20.UC1** Given a visitor opens an address that doesn't exist, When the page loads, Then they see «این صفحه پیدا نشد» and «بازگشت به صفحه‌ی اصلی» leading to `/`.
- **F-20.UC2** Given a page fails unexpectedly, When the error page shows, Then the visitor sees «مشکلی پیش آمد», «تلاش دوباره» and a way home.

## 6. Acceptance criteria
- [x] F-20.R1: `src/app/not-found.tsx` renders `Notice` with `common.notFound` (title seen in `e2e/team.spec.ts`, `e2e/occasions.spec.ts`, `e2e/team-reports.spec.ts`).
- [x] F-20.R3: `src/app/checkout/unavailable/page.tsx` uses `Notice` (`e2e/checkout-unavailable.spec.ts`).
- [x] F-20.R4: no verse on payment-unavailable (`e2e/checkout-unavailable.spec.ts`) or error (`src/features/app/ErrorNotice.test.tsx`).
- [x] F-20.R6: axe clean on `/missing-page` and `/checkout/unavailable` (`e2e/a11y.spec.ts`).
- [x] F-20.R6: `/missing-page` and `/checkout/unavailable` in the no-horizontal-scroll check (`e2e/layout.spec.ts`).
- [x] F-20.UC1: not-found title and home link on unknown addresses (`e2e/team.spec.ts`, `e2e/sizing.spec.ts`).
- [x] F-20.R2, UC2: error page explains, retries and links home (`src/features/app/ErrorNotice.test.tsx`).
- [x] F-20.R10: illustration < 64px above the title, home link < 140px below it (`e2e/sizing.spec.ts`).
- [ ] F-20.R5: one primary per system page (no test).
- [ ] F-20.R8–R9: drawings shown where listed (no test).

## 7. Copy keys
`common.notFound.title`, `common.notFound.body`, `common.notFound.home`, `common.error.title`, `common.error.body`, `cart.retry`, `cart.empty`, `cart.browse`, `checkout.payment.*`.

## 8. References
- Product Spec §E.4 · Brand Spec §3, §4 rule 3, §5 rules 1 and 7, §8.1 (System pages row), §12 (prototypes), "Occasion pages (decided)" (system-page drawings) · Technical Spec §2.
- Code: `src/app/not-found.tsx`, `src/app/error.tsx`, `src/features/app/ErrorNotice.tsx`, `src/app/checkout/unavailable/page.tsx`, `src/components/Notice/`, `src/components/EmptyState/`, `src/copy/common.ts`, `public/illustrations/`.
- Tests: `e2e/a11y.spec.ts`, `e2e/checkout-unavailable.spec.ts`, `e2e/layout.spec.ts`, `e2e/sizing.spec.ts`, `src/features/app/ErrorNotice.test.tsx`.

## 9. Open questions
- With remembering on (F-01.R8), `/` redirects to the remembered landing; is that the intended "home" target for not-found and error?

## 10. Decisions and implementation notes
- (Phase 4) The error page offers «تلاش دوباره» as well as a way home; covered by a component test.
- (2026-12-26) The seal is no longer used on system pages; Open Doodles illustrations replace it.
- (2026-12-26) Secondary actions became ghost buttons (polish pass). The not-found page's only action, the home link, became ghost as well, so the page had no primary; fixed in Phase 7 — the home link is the page's one primary again (R1, R5).
