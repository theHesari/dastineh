# F-08 Cart

**Status:** built · **Phase:** 2 · **Depends on:** F-06 · **Used by:** F-09

## 1. Summary
The buyer's cart at `/cart`: the works they chose, grouped by the artist who made them, with quantities and a total in Toman, and one way forward to checkout (F-09). It stays intact when payment turns out to be unavailable.

## 2. Definitions
- **cart** — the works a buyer has added, each with a quantity («سبد خرید» in header and page title, «سبد» on buttons).
- **artist group** — the cart lines for one artist, shown together under that artist's name.
- **line** — one work in the cart with its quantity and line price.
- **total** — the sum of all lines, in Toman.

## 3. Users and entry points
- Buyers, from «افزودن به سبد» on a product page (F-06), the header cart link («سبد خرید»), and «بازگشت به سبد» on the payment-unavailable page (F-09).

## 4. Requirements
- **F-08.R1** (changed 2026-12-26, owner) `/cart` is one clean list: photo, title (links to the work), maker, unit price, quantity, line total, remove; then the item count and total.
- **F-08.R2** Each line MUST show the work's title and price, and let the buyer change its quantity.
- **F-08.R3** The cart MUST show the total; all prices and quantities in Toman with Persian digits (Product Spec §E.3; Technical Spec §1.4).
- **F-08.R4** The page MUST have one primary action (`seal`) that continues to checkout (F-09).
- **F-08.R5** The page title MUST be «سبد خرید»; buttons use «سبد» (Brand glossary).
- **F-08.R6** The cart MUST keep its contents after the buyer returns from `/checkout/unavailable` (F-09.R3; Product Spec §E.4).
- **F-08.R7** No verse on the cart (Brand Spec §4 rule 3).
- **F-08.R8** An empty cart MUST suggest a next step rather than a dead end (Product Spec §B.6).
- **F-08.R9** Quantity controls MUST be keyboard operable, ≥ 44×44px, with accessible names (Technical Spec §2).
- **F-08.R10** Prices MUST be bidi-isolated from titles.
- **F-08.R11** Removing a work MUST ask first (confirm dialog) and confirm with a toast; +/− do not ask (Phase 5 decision).
- **F-08.R12** «ادامه‌ی خرید» goes to `/checkout` (F-09).

## 5. Use cases
- **F-08.UC1** Given a buyer with works from two artists, When they open `/cart`, Then they see two groups, each under its artist's name, and one total.
- **F-08.UC2** Given a line with quantity ۱, When the buyer raises it to ۲, Then the line price and total update.
- **F-08.UC3** Given a buyer back from `/checkout/unavailable`, When the cart loads, Then it holds the same works and quantities.

## 6. Acceptance criteria
- [ ] F-08.R1, UC1: grouping by artist (unit + e2e).
- [ ] F-08.R2, R3, UC2: quantity change updates line and total (unit).
- [ ] F-08.R4: exactly one `seal` primary, leads to F-09 (e2e).
- [ ] F-08.R6, UC3: cart unchanged after the unavailable page (e2e).
- [ ] F-08.R7: no verse on `/cart` (e2e).
- [ ] F-08.R8: empty cart shows a next-step link (e2e).
- [ ] F-08.R9: axe clean; keyboard walk (e2e).

## 7. Copy keys
`common.nav.cart`, `common.toman`, `checkout.payment.back` (on F-09, links here). New copy needed (translation-quality review): the continue-to-checkout button (F-09 §3 names «ادامه‌ی خرید», not yet in `src/copy`), quantity labels, remove action, total label, empty-cart message.

## 8. References
- Product Spec §E.1, §E.3, §E.4, §B.6 · Brand Spec §3 (glossary), §4 rule 3, §11 · Technical Spec §1.4, §2.
- Code: `src/components/SiteHeader/` (links `/cart`), `src/app/checkout/unavailable/page.tsx` (links `/cart`).

## 9. Open questions
- Where the cart lives for a buyer who isn't signed in, and whether it moves to their account on sign-in (F-10).
- Is quantity capped by the artist's stock (Product Spec §C.4)? What if stock drops while a work is in the cart?
- Is a per-artist subtotal shown, or only the overall total?
- Delivery cost: shown in the cart, at checkout, or not at all (F-16)?
- Can a buyer remove a line directly, or only by setting quantity to zero?
- What next step does the empty cart offer?
