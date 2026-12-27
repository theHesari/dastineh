# F-08 Cart

**Status:** built · **Phase:** 2, 5 (clean list, confirm and toasts) · **Depends on:** F-06 · **Used by:** F-09

## 1. Summary
The buyer's cart at `/cart`: one clean list of the works they chose, with quantities, fresh prices and a total in Toman, and one way forward to checkout (F-09). It lives in the browser, needs no account, and stays intact when payment turns out to be unavailable.

## 2. Definitions
- **cart** — the works a buyer has added, each with a quantity 1–99 («سبد خرید» in header and page title, «سبد» on buttons). Stored in the browser (`localStorage` key `dastineh_cart`) as `{ id, qty }` lines.
- **artist group** — withdrawn with F-08.R1 (2026-12-26).
- **line** — one work in the cart: photo, title, maker, unit price, quantity, line total and remove.
- **total** — the sum of all lines, in Toman, from prices fetched fresh from the server.

## 3. Users and entry points
- Buyers, from «افزودن به سبد» and «دیدن سبد» on a product page (F-06), the header cart link («سبد خرید», with the item count), «ویرایش سبد» at checkout and «بازگشت به سبد» on the payment-unavailable page (F-09).

## 4. Requirements
- **F-08.R1** (changed 2026-12-26: owner asked for one clean list instead of groups by artist) `/cart` is one clean list: photo, title (links to the work), maker, unit price, quantity, line total, remove; then the item count («{n} کار», counting quantities) and «جمع کل».
- **F-08.R2** Each line MUST show the work's title and price, and let the buyer change its quantity with −/+ (1–99).
- **F-08.R3** The cart MUST show the total; all prices and quantities in Toman with Persian digits (Product Spec §E.3; Technical Spec §1.4).
- **F-08.R4** The page MUST have one primary action (`seal`) that continues to checkout (F-09).
- **F-08.R5** The page title MUST be «سبد خرید»; buttons use «سبد» (Brand glossary).
- **F-08.R6** The cart MUST keep its contents after the buyer returns from `/checkout/unavailable` (F-09.R3; Product Spec §E.4) and across reloads. The cart is not emptied when «پرداخت» records the order as awaiting payment (F-09). (changed 2026-12-27: orders are now recorded; the cart still stays.)
- **F-08.R7** No verse on the cart (Brand Spec §4 rule 3).
- **F-08.R8** An empty cart MUST suggest a next step rather than a dead end (Product Spec §B.6): the empty-basket drawing (`EmptyState illustration="unboxing"`, F-20), «سبد خریدتان خالی است.» with a ghost «دیدن کارها» to `/shop`.
- **F-08.R9** Quantity controls MUST be keyboard operable, ≥ 44×44px, with accessible names (Technical Spec §2).
- **F-08.R10** Prices MUST be bidi-isolated from titles.
- **F-08.R11** Removing a work MUST ask first (confirm dialog ««{title}» از سبد حذف شود؟») and confirm with the toast «از سبد حذف شد.»; cancelling returns focus to the remove button; +/− do not ask (Phase 5 decision).
- **F-08.R12** «ادامه‌ی خرید» goes to `/checkout` (F-09), which asks a signed-out buyer to sign in first.
- **F-08.R13** Titles and prices MUST come from the server on each visit, not from what the browser stored; a work that no longer exists or was hidden is dropped from the cart with the note «یکی از کارهای سبدتان دیگر در دسترس نیست و از سبد برداشته شد.».
- **F-08.R14** When the prices can't be loaded, the cart MUST show «قیمت‌های سبد به‌روز نشد. لطفاً اتصال اینترنت را بررسی کنید.» with «تلاش دوباره», never a blank page.
- **F-08.R15** Stored cart data is untrusted: on load, invalid lines are dropped, duplicates merged and quantities clamped to 1–99; the server reads at most 100 ids.
- **F-08.R16** The header cart link MUST show the number of items (sum of quantities) once the cart is not empty, on phones too.
- **F-08.R17** Layout follows Brand Spec §8.1 (basket row); kit screen «سبد خرید» (§12).
- **F-08.R18** The basket stepper MUST stop at the work's stock. When fresh data shows less stock than a line's quantity, the line is lowered to the stock with the note «تعداد بعضی کارها به اندازه‌ی موجودی‌شان کم شد.»; a sold-out work is dropped with the unavailable note (Phase 7).

## 5. Use cases
- **F-08.UC1** (changed 2026-12-26: no grouping, see R1) Given a buyer with works from two artists, When they open `/cart`, Then they see one list with each work's maker on its line, and one total.
- **F-08.UC2** Given a line with quantity ۱, When the buyer raises it to ۲, Then the line price and total update.
- **F-08.UC3** Given a buyer back from `/checkout/unavailable`, When the cart loads, Then it holds the same works and quantities.

## 6. Acceptance criteria
- [x] F-08.R1, UC1: one list with photo, name, price and total (`e2e/cart.spec.ts`).
- [x] F-08.R2, R3, R6, UC2: quantity change updates the total and survives a reload (`e2e/cart.spec.ts`, `src/features/cart/store.test.ts`).
- [ ] F-08.R4: exactly one `seal` primary on `/cart` (not covered by a test).
- [x] F-08.R12: «ادامه‌ی خرید» leads to sign-in, then `/checkout` (`e2e/checkout.spec.ts`, `e2e/no-reload.spec.ts`).
- [x] F-08.R6, UC3: cart unchanged after the unavailable page (`e2e/checkout.spec.ts`).
- [ ] F-08.R7: no verse on `/cart` (not covered by a test).
- [x] F-08.R18: the basket stepper stops at the stock (`e2e/work.spec.ts` F-06.R15); [ ] lowering a line to fresh stock with the `cart.limited` note (not covered by a test).
- [x] F-08.R8: empty cart shows a next-step link (`e2e/cart.spec.ts`).
- [x] F-08.R9: axe clean (`e2e/a11y.spec.ts`); [ ] keyboard walk (not covered by a test).
- [x] F-08.R11: remove asks, cancel keeps the line and returns focus, confirm removes with a toast (`e2e/cart.spec.ts`, `src/features/feedback/feedback.test.tsx`).
- [x] F-08.R13: a vanished work is dropped with a note (`e2e/cart.spec.ts`).
- [x] F-08.R14: failed refresh offers a retry (`e2e/cart.spec.ts`).
- [x] F-08.R15: clamps, merges duplicates, drops junk (`src/features/cart/store.test.ts`).
- [x] F-08.R16: header count, desktop and phone (`e2e/cart.spec.ts`).
- [x] F-08.R17: `--page-top`, centred, no horizontal scroll (`e2e/spacing.spec.ts`, `e2e/sizing.spec.ts`, `e2e/layout.spec.ts`).

## 7. Copy keys
`cart.*` (title, empty, browse, total, quantity, more, less, remove, removeLabel, continue, removeConfirm, removeConfirmBody, removed, count, unitPrice, lineTotal, loadFailed, retry, limited, unavailable), `common.nav.cart`, `common.toman`, `common.feedback.*`, `checkout.payment.back` and `checkout.editCart` (F-09, link here).

## 8. References
- Product Spec §E.1, §E.3, §E.4, §B.6 · Brand Spec §3 (glossary), §4 rule 3, §8.1, §11, §12 · Technical Spec §1.4, §2.
- Code: `src/app/cart/page.tsx`, `src/features/cart/` (`store.ts`, `useCartRows.ts`, `actions.ts`, `CartView.tsx`, `CartLine.tsx`, `CartLink.tsx`), `src/components/QuantityStepper/`, `src/features/feedback/` (`confirm.ts`, `toast.ts`, `FeedbackHost.tsx`), `src/api/works.ts` (`getWorksByIds`).

## 9. Open questions
- Delivery cost: shown in the cart, at checkout, or not at all (F-16)? (Shown nowhere today.)

## 10. Decisions and implementation notes
- Where the cart lives (Phase 2): in the browser (Zustand + `localStorage`), no account needed; it does not move to the account on sign-in.
- Per-artist subtotal: none; one total only (R1, 2026-12-26).
- Removing a line: directly with «حذف», after a confirm (R11); −/+ never goes below ۱.
- Empty-cart next step: «دیدن کارها» to `/shop` (R8).
- Fresh prices come through a server action (`loadCartWorks`) and TanStack Query, keyed by the sorted ids.
- Stock cap (was open, Phase 7): quantities stop at the stock (at most 99); a line above fresh stock is lowered, a sold-out work is dropped (R18).
