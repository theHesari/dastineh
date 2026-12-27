# F-06 Product page

**Status:** partly built (delivery estimate waits on F-16; one photo per work) · **Phase:** 2, 5–6 · **Depends on:** F-02, F-04, F-05, F-13, F-16 · **Used by:** F-07, F-08, F-14, F-15

## 1. Summary
The page for one work at `/works/[id]`: its photo, price, the details a buyer needs to decide, the maker behind it with the start of their story, and one action — a quantity and «افزودن به سبد». It is where the buyer's trust is won: a real piece, signed by a real artist, with the verified badge explained in plain words.

## 2. Definitions
- **work** — one published item (Brand glossary: «کار»).
- **details** — description plus the facts list: category («نوع کار»), materials («جنس»), dimensions («اندازه») and occasions («مناسبت»).
- **maker block** — the artist card (workshop photo, name, craft · city, drawn signature when they have one), linking to their artist page (F-07), then the start of their story.
- **in-basket line** — the note under the action saying how many of this work are already in the basket.
- **delivery estimate** — the single delivery time shown to buyers (F-16).

## 3. Users and entry points
- Buyers, from any product card (F-02 strip, F-04 results, F-05 lists, F-07 works, F-19 occasion pages), the cart line title (F-08), or `/works/[id]` directly.

## 4. Requirements
- **F-06.R1** `/works/[id]` MUST show the photo, title, price, description, the facts list, the maker block and the delivery estimate. The delivery estimate is not shown yet (waits on F-16); the page shows one photo per work (the work model has one `image_url`).
- **F-06.R2** The page MUST have exactly one primary action, «افزودن به سبد» (`seal`), which adds the work to the cart (F-08).
- **F-06.R3** Price MUST be in Toman with Persian digits, bidi-isolated from the title (Technical Spec §1.4).
- **F-06.R4** The maker block MUST show the artist's drawn signature; when they have none, nothing stands in for it (no Nastaliq name) (Product Spec §A signature note).
- **F-06.R5** The artist's name MUST link to the artist page (F-07): both the byline above the title and the maker card.
- **F-06.R5a** (owner, 2026-12-26) A quantity stepper (1–99, −/+ named per work) beside «افزودن به سبد»; adding shows the toast «به سبد اضافه شد.» and resets the stepper to ۱; when the work is already in the basket the page says how many («۲ عدد از این کار در سبد شماست.») with the link «دیدن سبد» to `/cart`. Quantities add up, capped at 99.
- **F-06.R6** When the maker is verified, the page MUST show «دست‌ساز تأییدشده» with its explanation «تیم دستینه نمونه‌ی کار این هنرمند را بررسی و دست‌ساز بودنش را تأیید کرده.» available on the page (F-13; Brand glossary: badge always with its explanation).
- **F-06.R7** Only public works have a page; an unknown id, or a work the team has hidden (F-18.R4), MUST show the not-found page (F-20) (changed 2026-12-27: and answer with HTTP status 404 — the request proxy checks that the subject exists before the page streams, `pageExists`, `src/api/exists.ts`; Technical §10.7.)
- **F-06.R8** Every work photo MUST have meaningful alt text: the artist's alt text (F-11.R8), else the title (Technical Spec §2.6).
- **F-06.R9** Photos MUST be served in modern formats at responsive sizes, lazy-loaded below the fold; the page SHOULD reach LCP ≤ 2.5s on a mid-range phone over Iranian 4G (Technical Spec §3.1–3.2). Uploads are re-encoded to WebP at most 1600px (F-11.R7); the photo is a `next/image` with `fill`, `priority` and `sizes="(min-width: 900px) 58vw, 100vw"`. (changed 2026-12-27: was a plain `<img>`.)
- **F-06.R10** The page MUST be server-rendered (Technical Spec §7).
- **F-06.R11** Optional fields the artist left empty MUST be omitted, not shown as blank (F-11.R5).
- **F-06.R12** The report link «این کار دست‌ساز نیست؟ گزارش بدهید» (F-15) is a quiet secondary link that opens a one-step reason form, never a second primary.
- **F-06.R13** Under the maker card, the page MUST show the first paragraph of the artist's story (at most three lines) and a link «بیشتر درباره‌ی {name}» to their page, when they have a story (Phase 6).
- **F-06.R14** Layout follows Brand Spec §8.1 (product row): from 900px photo │ details side by side (`7fr │ 5fr`, details at most 480px), both sticky so the shorter column stays still; stacked photo-first on phones. Photo 4:5. (changed 2026-12-27: column ratio stated.) The kit screen is «صفحه‌ی کار» (Brand Spec §12).
- **F-06.R15** The quantity offered MUST never exceed the stock left (stock minus what is already in the basket, at most 99). A sold-out work shows a disabled «فعلاً موجود نیست»; when the basket already holds all the stock, a disabled «همه‌ی موجودی در سبد شماست» (Phase 7). Test: `AddToCart.test.tsx`, `e2e/work.spec.ts`.
- **F-06.R16** (owner, 2026-12-27) Opening a work from a card: the card photo grows into the product photo (shared name `work-<id>`, 0.45s) while the previous page fades out (0.2s); when the details arrive after the photo they rise in (0.3s). The product page's loading state already shows the card's photo in the photo slot, and the card photo stays under the large one until it loads. Only card → product animates (cards in `ResultsGrid`: `/shop`, `/search`, occasion and artist pages, «حساب من»); no other page change animates (no site-wide crossfade). Browser back/forward, a direct visit and reduced motion show no animation. (changed 2026-12-27: was a crossfade on every page change.)

## 5. Use cases
- **F-06.UC1** Given a buyer on a verified maker's work, When they open the badge explanation, Then they read what the badge means.
- **F-06.UC2** Given a buyer on a product page, When they choose a quantity and tap «افزودن به سبد», Then the work is in their cart with that quantity, a toast confirms it, and the in-basket line shows the new count (F-08).
- **F-06.UC3** Given a maker without a drawn signature, When the page loads, Then the maker card shows their name and nothing in the signature's place.

## 6. Acceptance criteria
- [x] F-06.R16: remembering the opened card and not rebuilding the page under a click (`src/features/works/opening.test.ts`); the morph itself is checked by hand (animation names `work-<id>`, `details-in`).
- [x] F-06.R1, R3, R5, R6, UC1: details, maker link, badge explanation render (`e2e/work.spec.ts`).
- [x] F-06.R2, R12: exactly one visible primary, «افزودن به سبد» (`e2e/work.spec.ts`).
- [x] F-06.R5a, UC2: quantity, toast, in-basket count that survives a reload and adds up (`e2e/work.spec.ts`, `src/features/cart/store.test.ts`).
- [ ] F-06.R4, UC3: signature image vs. no stand-in (unit).
- [x] F-06.R7: unknown id → not-found (`e2e/work.spec.ts`); hidden work → not-found (`e2e/team-reports.spec.ts`); `/works/no-such-work` answers 404 and `/works/bowl` 200 (`e2e/admin-ops.spec.ts`).
- [ ] F-06.R7: a hidden work answers status 404 (not covered by a test; only the not-found content is checked).
- [x] F-06.R15: never more than the stock left (`src/features/cart/AddToCart.test.tsx`); a one-of-a-kind work is added once, then «همه‌ی موجودی در سبد شماست» (`e2e/work.spec.ts`).
- [x] F-06.R5: byline and maker card link to the artist (`e2e/work.spec.ts`, `e2e/artist.spec.ts`).
- [ ] F-06.R9: LCP budget on a throttled mobile profile (e2e/perf).
- [x] F-06.R11: a work without materials or dimensions shows only «نوع کار» and «مناسبت» (`e2e/work.spec.ts`).
- [ ] F-06.R13: story excerpt and «بیشتر درباره‌ی …» link (unit or e2e).
- [x] F-06.R14: side by side and sticky on wide, stacked on phones; `--page-top` (`e2e/sizing.spec.ts`, `e2e/spacing.spec.ts`).
- [x] axe clean and no horizontal scroll on `/works/bowl` (`e2e/a11y.spec.ts`, `e2e/layout.spec.ts`).

## 7. Copy keys
`common.buttons.addToCart`, `common.badge`, `common.badgeNote`, `common.toman`, `common.listSeparator`, `common.work.*` (facts labels), `common.cart.added`, `common.cart.inBasket`, `common.cart.view`, `cart.quantity`, `cart.more`, `cart.less`, `about.readMore`, `report.*` (F-15). Still needed: delivery-estimate label (F-16).

## 8. References
- Product Spec §A (signature usage), §B.5, §D.1 · Brand Spec §1, §3 (glossary, verified badge, report link), §8.1, §10, §12 · Technical Spec §2.6, §3, §7.
- Code: `src/app/works/[id]/page.tsx`, `src/components/WorkDetail/`, `src/features/cart/AddToCart.tsx`, `src/components/QuantityStepper/`, `src/features/report/ReportListing.tsx`, `src/features/works/{opening.ts,RevealDetails.tsx,CardPhoto.tsx,WorkPreview.tsx}`, `src/components/WorkDetail/WorkDetailSkeleton.tsx`, `src/features/app/Providers.tsx` (click listener), `src/app/globals.css` (view-transition rules), `src/components/ArtistCard/`, `src/components/VerifiedBadge/`, `src/api/works.ts` (`getWork`), `src/proxy.ts` and `src/api/exists.ts` (404 status), `src/types/listing.ts` (`WorkDetail`), `src/features/feedback/toast.ts`.

## 9. Open questions
- Delivery estimate source before F-16 exists: omit (current), or show a fixed estimate?
- Are reviews (F-14) shown on this page?
- Multiple photos: gallery behaviour and maximum count (the model has one photo today).

## 10. Decisions and implementation notes
- Work model (answered, Phase 2): description, materials, dimensions, stock and category are columns on `works`, occasions a join table (`db/migrations/001_catalog.sql`); the add-work form (F-11) fills them.
- After «افزودن به سبد» (owner, 2026-12-26): the buyer stays on the page; a toast confirms and the in-basket line links to the basket.
- F-06.R1 delivery estimate deferred until F-16 (no orders or carrier yet).
- (changed 2026-12-27) F-06.R7: the proxy (`src/proxy.ts`) looks the work up (`pageExists`: exists and not hidden) and rewrites to the not-found page with status 404 before anything streams; before, Cache Components streamed the not-found page with status 200 + `noindex`. The comment in `e2e/work.spec.ts` («status stays 200») predates this.
- Stock 0 (was open): the page stays and shows the disabled «فعلاً موجود نیست» (R15).
- F-06.R9 (changed 2026-12-27): the photo moved to `next/image`; only the loading-state card photo (`WorkDetailSkeleton`, `CardPhoto`) is a plain `<img>`, the exact image the card already loaded.
