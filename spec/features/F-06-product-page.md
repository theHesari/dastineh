# F-06 Product page

**Status:** built · **Phase:** 2 · **Depends on:** F-02, F-04, F-05, F-13, F-16 · **Used by:** F-07, F-08, F-14, F-15

## 1. Summary
The page for one work at `/works/[id]`: photos, price, the details a buyer needs to decide, the maker behind it, and one action — «افزودن به سبد». It is where the buyer's trust is won: a real piece, signed by a real artist, with the verified badge explained in plain words.

## 2. Definitions
- **work** — one published item (Brand glossary: «کار»).
- **details** — description, materials and dimensions of a work.
- **maker block** — the artist's name, drawn signature (or name when none) and a link to their artist page (F-07).
- **delivery estimate** — the single delivery time shown to buyers (F-16).

## 3. Users and entry points
- Buyers, from any product card (F-02 strip, F-04 results, F-05 lists, F-07 works) or `/works/[id]` directly.

## 4. Requirements
- **F-06.R1** `/works/[id]` MUST show photos, title, price, description, materials, dimensions, the maker block and the delivery estimate.
- **F-06.R2** The page MUST have exactly one primary action, «افزودن به سبد» (`seal`), which adds the work to the cart (F-08).
- **F-06.R3** Price MUST be in Toman with Persian digits, bidi-isolated from the title (Technical Spec §1.4).
- **F-06.R4** The maker block MUST show the artist's drawn signature; when they have none, nothing stands in for it (no Nastaliq name) (Product Spec §A signature note).
- **F-06.R5** The maker block MUST link to the artist page (F-07).
- **F-06.R5a** (owner, 2026-12-26) A quantity stepper (1–99) beside «افزودن به سبد»; adding shows a toast; when the work is already in the basket the page says how many («۲ عدد از این کار در سبد شماست.») with a link to the basket. Quantities add up, capped at 99.
- **F-06.R6** When the maker is verified, the page MUST show «دست‌ساز تأییدشده» with its explanation «تیم دستینه نمونه‌ی کار این هنرمند را بررسی و دست‌ساز بودنش را تأیید کرده.» available on the page (F-13; Brand glossary: badge always with its explanation).
- **F-06.R7** Only published works have a page; an unknown or unpublished id MUST show the not-found page (F-20).
- **F-06.R8** Every photo MUST have meaningful alt text, defaulting from the title (Technical Spec §2.6).
- **F-06.R9** Photos MUST be served in modern formats at responsive sizes, lazy-loaded below the fold; the page SHOULD reach LCP ≤ 2.5s on a mid-range phone over Iranian 4G (Technical Spec §3.1–3.2).
- **F-06.R10** The page MUST be server-rendered (Technical Spec §7).
- **F-06.R13** Under the maker card, the page MUST show the first paragraph of the artist's story (at most three lines) and a link «بیشتر درباره‌ی {name}» to their page, when they have a story (Phase 6).
- **F-06.R11** Optional fields the artist left empty MUST be omitted, not shown as blank (F-11.R5).
- **F-06.R12** The report link (F-15) is a quiet secondary link, never a second primary.

## 5. Use cases
- **F-06.UC1** Given a buyer on a verified maker's work, When they open the badge explanation, Then they read what the badge means.
- **F-06.UC2** Given a buyer on a product page, When they tap «افزودن به سبد», Then the work is in their cart, grouped under its artist (F-08).
- **F-06.UC3** Given a maker without a drawn signature, When the page loads, Then their name appears where the signature would be.

## 6. Acceptance criteria
- [ ] F-06.R1: all fields render for a fully filled work (e2e).
- [ ] F-06.R2, R12: exactly one `seal` primary (e2e).
- [ ] F-06.R4, UC3: signature image vs. name fallback (unit).
- [ ] F-06.R6, UC1: badge disclosure toggles `aria-expanded` and shows the note (unit; `VerifiedBadge` already tested).
- [ ] F-06.R7: unpublished id → not-found (e2e).
- [ ] F-06.R9: LCP budget on a throttled mobile profile (e2e/perf).
- [ ] F-06.R11: a work with only required fields renders without empty labels (unit).

## 7. Copy keys
`common.buttons.addToCart`, `common.badge`, `common.badgeNote`, `common.toman`. New copy needed (translation-quality review): labels for description, materials, dimensions and delivery estimate; maker-link label; added-to-cart confirmation.

## 8. References
- Product Spec §A (signature usage), §B.5, §D.1 · Brand Spec §1, §3 (glossary, verified badge, report link), §10 · Technical Spec §2.6, §3, §7.
- Code: `src/components/VerifiedBadge/` (`explain`), `src/components/ArtistCard/` (signature fallback), `src/components/ProductCard/` (links to `/works/[id]`), `src/types/listing.ts`.

## 9. Open questions
- `Listing` has no description, materials, dimensions, stock or photo list yet; and the add-product spec (Product Spec §C.4) does not list materials or dimensions, while `artist.form.moreBody` does. Confirm the work model.
- What happens when stock is 0: hide the page, or show it without «افزودن به سبد»?
- After «افزودن به سبد»: stay on the page with a confirmation, or open the cart?
- Delivery estimate source before F-16 exists (Phase 4): omit, or show a fixed estimate?
- Are reviews (F-14) shown on this page?
- Multiple photos: gallery behaviour and maximum count.

## 10. Implementation notes (Phase 2)
- F-06.R1 delivery estimate deferred until F-16 (no orders or carrier yet).
- F-06.R7: unknown ids stream the not-found page with status 200 + `noindex` (Next 16 Cache Components); a true 404 would need a database check in the proxy.
- F-06.R9: plain `<img>` until real photos exist; switch to `next/image` then.
