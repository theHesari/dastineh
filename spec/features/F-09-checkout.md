# F-09 Checkout and payment-unavailable

**Status:** built (orders recorded as «در انتظار پرداخت»; no gateway yet) · **Phase:** 1 (notice page), 5 (delivery step) · **Depends on:** F-08, F-10 · **Used by:** F-16, F-17

## 1. Summary
Turning a cart into an order at `/checkout` («تحویل و پرداخت»). In v1 there is no payment gateway: a signed-in buyer chooses or adds a delivery address, checks the order card, and «پرداخت» (after a confirm) records the order as awaiting payment, then opens a calm page explaining online payment is coming soon. The cart stays intact; the team sees the order in the admin app (F-21) and the buyer in «سفارش‌های من» (F-12.R21).

## 2. Definitions
- **checkout** — address → pay. The confirmation step waits on a gateway.
- **order** — a row in `orders` (status `awaiting_payment` until a gateway exists) with the address copied in and one `order_items` line per work (title, price, qty, commission % as they were when ordered).
- **delivery address** — recipient name, recipient mobile, province (one of the 31), city, full street address, 10-digit postal code. A buyer keeps up to 10, newest first.
- **order card** — the summary beside the address: each work × quantity with its line price, the item count and «جمع کل».
- **payment-unavailable page** — `/checkout/unavailable`, the notice shown instead of a gateway.

## 3. Users and entry points
- Buyers, from «ادامه‌ی خرید» in the cart (F-08); a signed-out buyer goes through `/sign-in?next=/checkout` first (F-10).

## 4. Requirements
- **F-09.R1** Checkout has as few steps as possible: address, then pay.
- **F-09.R2** (Phase 5) `/checkout` requires sign-in. Saved addresses (up to 10 per user) are radio cards, newest selected; «افزودن نشانی تازه» opens the form (recipient, mobile, province from the 31, city, street, 10-digit postal code). Deleting an address asks first («این نشانی حذف شود؟»); saving («نشانی ذخیره شد.») and deleting («نشانی حذف شد.») show a toast. Addresses are scoped to their owner (`src/api/addresses.ts`).
- **F-09.R3** «پرداخت» is disabled until an address is chosen (with the note «برای ادامه یک نشانی انتخاب کنید.») and while prices load; it opens the confirm «برویم سراغ پرداخت؟» repeating recipient, city and street, and total, then records the order (F-09.R12) and routes to `/checkout/unavailable`; Escape or «انصراف» stays on `/checkout`; the cart is unchanged. If the order isn't recorded (a work sold out or hidden meanwhile, address gone) the buyer stays on `/checkout`, a toast says «سفارش ثبت نشد…» (`checkout.orderFailed`) and the basket prices refresh; «پرداخت» is busy while recording. (changed 2026-12-27: an order is now recorded; failure keeps the buyer on checkout)
- **F-09.R4** The notice page shows its title, explanation, «بازگشت به سبد» (primary, to `/cart`) and «ادامه‌ی گشت‌وگذار» (ghost, to `/shop`) (changed 2026-12-27: links to /shop, not /); no verse (transactional flow).
- **F-09.R5** Prices and totals in Toman with Persian digits.
- **F-09.R6** Address validation runs on the server; every field is required. The mobile is an Iranian mobile in any common form or digit system (stored as `09…`); the postal code accepts Persian digits, spaces and dashes and must be 10 digits; recipient ≤ 80, city ≤ 60, street ≤ 300 characters. Each error shows under its field, and the typed values are kept.
- **F-09.R7** With 10 addresses saved, a new one is refused with «تا ۱۰ نشانی می‌توانید ذخیره کنید. برای نشانی تازه، یکی از قبلی‌ها را حذف کنید.»; the limit holds under parallel submits.
- **F-09.R8** With no saved address the form is open; after deleting the last one it opens again. A newly saved address becomes the selected one.
- **F-09.R9** The order card uses the same fresh server prices as the cart (F-08.R13) and offers «ویرایش سبد» back to `/cart`.
- **F-09.R10** An empty cart at checkout shows the empty-cart state with «دیدن کارها» (to `/shop`, F-08.R8) instead of the form.
- **F-09.R11** Layout follows Brand Spec §8.1 (checkout row); kit screens «تحویل و پرداخت» and «پرداخت» (§12).
- **F-09.R12** (owner, 2026-12-27) Confirming «پرداخت» records the order as «در انتظار پرداخت» — the buyer's own address copied in, and each line's title, price and the artist's commission (Studio 10%, Pro 4%) copied from the database, quantities capped by stock, hidden or sold-out works dropped, total computed on the server; the browser sends only the address id and `{id, qty}` lines (at most 100, qty 1–99) — then opens the payment-unavailable page. The basket stays as it is. The team sees it in the admin app (F-21.R8). Pressing «پرداخت» again for the same basket within a day (back from the payment page, a double tap) reuses the open order instead of recording a duplicate (`src/api/orders.test.ts`). (changed 2026-12-27)

## 5. Use cases
- **F-09.UC1** Given a buyer with items in the cart, When they fill the address and tap «پرداخت», Then they see the payment-unavailable page and their cart still holds the same items.
- **F-09.UC2** Given a buyer with one saved address, When they delete it and confirm, Then a toast confirms and the empty form opens.

## 6. Acceptance criteria
- [x] F-09.R12: own address only, database prices and commission, stock cap (`src/api/orders.test.ts`).
- [x] F-09.R4 (title, «بازگشت به سبد», no verse): `e2e/checkout-unavailable.spec.ts`; «ادامه‌ی گشت‌وگذار» → `/shop` (not covered by a test).
- [x] F-09.R1–R3, R5, R8, UC1: `e2e/checkout.spec.ts`, `e2e/no-reload.spec.ts`.
- [x] F-09.R12 end to end: the recorded order shows «در انتظار پرداخت» in «سفارش‌های من» (`e2e/checkout.spec.ts`, F-09.UC1).
- [ ] F-09.R3: an unrecorded order keeps the buyer on checkout with the toast (not covered by a test).
- [x] F-09.R2 owner scoping, R6, R7: `src/api/addresses.test.ts`; field errors on screen: `e2e/checkout.spec.ts`.
- [x] F-09.UC2: `e2e/checkout.spec.ts`.
- [x] F-09.R10: `e2e/checkout.spec.ts`.
- [x] confirm dialog passes axe: `src/features/feedback/feedback.test.tsx`; [ ] axe on `/checkout` signed in (e2e).
- [x] axe clean and no horizontal scroll on `/checkout/unavailable`: `e2e/a11y.spec.ts`, `e2e/layout.spec.ts`.

## 7. Copy keys
`checkout.*` (orderFailed, title, addressTitle, addNew, cancelNew, save, fields.*, errors.*, limit, saved, deleted, delete, deleteLabel, deleteConfirm, summaryTitle, editCart, chooseAddress, pay, payConfirm, payConfirmBody, payment.*), `copy/provinces.ts`, `cart.count`, `cart.total`, `cart.empty`, `cart.browse`, `common.feedback.*`.

## 8. References
- Product Spec §E · Brand Spec §4 rule 3, §8.1, §12 · Technical Spec §4.2.
- Code: `src/app/checkout/page.tsx`, `src/app/checkout/unavailable/page.tsx`, `src/features/checkout/` (`Checkout.tsx`, `CheckoutFlow.tsx`, `AddressPicker.tsx`, `AddressForm.tsx`, `actions.ts`, `validate.ts`), `src/api/addresses.ts`, `src/api/orders.ts` (`placeOrder`), `src/lib/plans.ts` (commission per plan), `db/migrations/004_addresses.sql`, `db/migrations/007_orders.sql`, `src/features/feedback/`, `src/components/Notice/`.

## 9. Open questions
- None open for v1. Payment, the confirmation step and delivery cost wait on a gateway and F-16. Stock is not reserved or decremented when an order is recorded.

## 10. Decisions and implementation notes
- (decided 2026-12-25) Sign-in is required at checkout: browsing and the cart need no account; «ادامه‌ی خرید» asks for phone + code (F-10) first.
- Phase 2 went straight from the cart to `/checkout/unavailable`; since Phase 5 (2026-12-26) the cart goes to `/checkout` (delivery step) first.
- The user id always comes from the session; address ids from the browser are only matched within that user's rows. The user row is locked while adding, so parallel submits can't pass 10.
- (changed 2026-12-27) «پرداخت» calls `recordOrder` (`src/features/checkout/actions.ts`) → `placeOrder` (`src/api/orders.ts`), which writes `orders` + `order_items` in one transaction; the unavailable page still shows no address or order number.
