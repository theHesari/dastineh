# F-20 System pages

**Status:** partly built (not-found) · **Phase:** 1 · **Depends on:** — · **Used by:** F-09

## 1. Summary
Calm full-page messages for when something is missing or goes wrong: the not-found page, the error page and the payment-unavailable notice. All share one Notice layout, so a dead end always looks the same, stays polite and offers a way on.

## 2. Definitions
- **Notice** — the shared layout: an illustration, title, short explanation and actions kept close together (`src/components/Notice`).
- **illustrations** — Open Doodles (CC0) recoloured to ink and sand, self-hosted in `public/illustrations/` (lost: not-found, spill: error, waiting: payment-unavailable, unboxing: empty cart).
- **not-found page** — shown for any unknown address.
- **error page** — shown when a page fails unexpectedly.
- **payment-unavailable page** — see F-09/payment-unavailable page; uses the Notice layout.

## 3. Users and entry points
- Anyone: an unknown URL (not-found), a failing page (error), «پرداخت» in checkout (F-09).

## 4. Requirements
- **F-20.R1** The not-found page MUST show the site header and the Notice with `common.notFound` title and body, and one primary action back to `/`.
- **F-20.R2** The error page MUST use the same Notice layout with the site header and offer a way back.
- **F-20.R3** The payment-unavailable page MUST use the same Notice layout (Product §E.4: styled like the 404 page).
- **F-20.R4** No verse on any system page (Brand §4 rule 3: never in error messages or payment).
- **F-20.R5** Each system page has one primary action (Brand §5 rule 1); others are text style.
- **F-20.R6** System pages MUST pass axe with no violations and have no horizontal scroll from 320px (Tech §2, Brand §8).
- **F-20.R7** Errors MUST NOT rely on color alone (Brand §5 rule 7).

## 5. Use cases
- **F-20.UC1** Given a visitor opens an address that doesn't exist, When the page loads, Then they see «این صفحه پیدا نشد» and «بازگشت به صفحه‌ی اصلی» leading to `/`.
- **F-20.UC2** Given a page fails unexpectedly, When the error page shows, Then the visitor sees a calm message and a way back.

## 6. Acceptance criteria
- [x] F-20.R1: `src/app/not-found.tsx` renders `Notice` with `common.notFound`.
- [x] F-20.R3: `src/app/checkout/unavailable/page.tsx` uses `Notice` (`e2e/checkout-unavailable.spec.ts`).
- [x] F-20.R6: axe clean on `/missing-page` and `/checkout/unavailable` (`e2e/a11y.spec.ts`).
- [ ] F-20.R6: `/missing-page` added to the no-horizontal-scroll check (`e2e/layout.spec.ts`).
- [ ] F-20.UC1: e2e for the not-found title and home link.
- [x] F-20.R2, UC2: error page (`src/app/error.tsx`).
- [x] Compact Notice: illustration < 64px above the title, home link < 140px below it (`e2e/sizing.spec.ts`).

## 7. Copy keys
`common.notFound.title`, `common.notFound.body`, `common.notFound.home`, `checkout.payment.*`. New copy needed (translation-quality review): error page title, body and action(s).

## 8. References
- Product Spec §E.4 · Brand Spec §3, §4 rule 3, §5 rules 1 and 7 · Technical Spec §2.
- Code: `src/app/not-found.tsx`, `src/app/checkout/unavailable/page.tsx`, `src/components/Notice/`, `src/copy/common.ts`.
- Tests: `e2e/a11y.spec.ts`, `e2e/checkout-unavailable.spec.ts`, `e2e/layout.spec.ts`.

## 9. Open questions
- Should the error page offer «try again» as well as a way back?
- With remembering on (F-01.R8), `/` redirects to the remembered landing; is that the intended "home" target for not-found?
- (Resolved 2026-12-26) The seal is no longer used here; illustrations replace it.

## 10. Implementation notes (Phase 4)
- `src/app/error.tsx`: same Notice layout, «تلاش دوباره» (primary, calls Next's `retry()`) and a text link home; covered by a component test.
