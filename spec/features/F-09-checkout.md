# F-09 Checkout and payment-unavailable

**Status:** built (no gateway; no order is created) · **Phase:** 1 (notice page), 5 (delivery step) · **Depends on:** F-08, F-10 · **Used by:** F-16, F-17

## 1. Summary
Turning a cart into an order at `/checkout` («تحویل و پرداخت»). In v1 there is no payment gateway: a signed-in buyer chooses or adds a delivery address, checks the order card, and «پرداخت» (after a confirm) opens a calm page explaining online payment is coming soon. No order is created and the cart stays intact.

## 2. Definitions
- **checkout** — address → pay. The confirmation step waits on a gateway.
- **delivery address** — recipient name, recipient mobile, province (one of the 31), city, full street address, 10-digit postal code. A buyer keeps up to 10, newest first.
- **order card** — the summary beside the address: each work × quantity with its line price, the item count and «جمع کل».
- **payment-unavailable page** — `/checkout/unavailable`, the notice shown instead of a gateway.

## 3. Users and entry points
- Buyers, from «ادامه‌ی خرید» in the cart (F-08); a signed-out buyer goes through `/sign-in?next=/checkout` first (F-10).

## 4. Requirements
- **F-09.R1** Checkout has as few steps as possible: address, then pay.
- **F-09.R2** (Phase 5) `/checkout` requires sign-in. Saved addresses (up to 10 per user) are radio cards, newest selected; «افزودن نشانی تازه» opens the form (recipient, mobile, province from the 31, city, street, 10-digit postal code). Deleting an address asks first («این نشانی حذف شود؟»); saving («نشانی ذخیره شد.») and deleting («نشانی حذف شد.») show a toast. Addresses are scoped to their owner (`src/api/addresses.ts`).
- **F-09.R3** «پرداخت» is disabled until an address is chosen (with the note «برای ادامه یک نشانی انتخاب کنید.») and while prices load; it opens the confirm «برویم سراغ پرداخت؟» repeating recipient, city and street, and total, then routes to `/checkout/unavailable`; Escape or «انصراف» stays on `/checkout`; no order is created; the cart is unchanged.
- **F-09.R4** The notice page shows its title, explanation, «بازگشت به سبد» (primary, to `/cart`) and «ادامه‌ی گشت‌وگذار» (to `/`); no verse (transactional flow).
- **F-09.R5** Prices and totals in Toman with Persian digits.
- **F-09.R6** Address validation runs on the server; every field is required. The mobile is an Iranian mobile in any common form or digit system (stored as `09…`); the postal code accepts Persian digits, spaces and dashes and must be 10 digits; recipient ≤ 80, city ≤ 60, street ≤ 300 characters. Each error shows under its field, and the typed values are kept.
- **F-09.R7** With 10 addresses saved, a new one is refused with «تا ۱۰ نشانی می‌توانید ذخیره کنید. برای نشانی تازه، یکی از قبلی‌ها را حذف کنید.»; the limit holds under parallel submits.
- **F-09.R8** With no saved address the form is open; after deleting the last one it opens again. A newly saved address becomes the selected one.
- **F-09.R9** The order card uses the same fresh server prices as the cart (F-08.R13) and offers «ویرایش سبد» back to `/cart`.
- **F-09.R10** An empty cart at checkout shows the empty-cart state with «دیدن کارها» (F-08.R8) instead of the form.
- **F-09.R11** Layout follows Brand Spec §8.1 (checkout row); kit screens «تحویل و پرداخت» and «پرداخت» (§12).
- **F-09.R12** (owner, 2026-12-27) Confirming «پرداخت» records the order as «در انتظار پرداخت» — the buyer's own address copied in, and each line's title, price and the artist's commission (Studio 10%, Pro 4%) copied from the database, quantities capped by stock — then opens the payment-unavailable page. The basket stays as it is. The team sees it in the admin app (F-21.R8).

## 5. Use cases
- **F-09.UC1** Given a buyer with items in the cart, When they fill the address and tap «پرداخت», Then they see the payment-unavailable page and their cart still holds the same items.
- **F-09.UC2** Given a buyer with one saved address, When they delete it and confirm, Then a toast confirms and the empty form opens.

## 6. Acceptance criteria
- [x] F-09.R12: own address only, database prices and commission, stock cap (`src/api/orders.test.ts`).
- [x] F-09.R4: `e2e/checkout-unavailable.spec.ts`.
- [x] F-09.R1–R3, R5, R8, UC1: `e2e/checkout.spec.ts`, `e2e/no-reload.spec.ts`.
- [x] F-09.R2 owner scoping, R6, R7: `src/api/addresses.test.ts`; field errors on screen: `e2e/checkout.spec.ts`.
- [x] F-09.UC2: `e2e/checkout.spec.ts`.
- [x] F-09.R10: `e2e/checkout.spec.ts`.
- [x] confirm dialog passes axe: `src/features/feedback/feedback.test.tsx`; [ ] axe on `/checkout` signed in (e2e).
- [x] axe clean and no horizontal scroll on `/checkout/unavailable`: `e2e/a11y.spec.ts`, `e2e/layout.spec.ts`.

## 7. Copy keys
`checkout.*` (title, addressTitle, addNew, cancelNew, save, fields.*, errors.*, limit, saved, deleted, delete, deleteLabel, deleteConfirm, summaryTitle, editCart, chooseAddress, pay, payConfirm, payConfirmBody, payment.*), `copy/provinces.ts`, `cart.count`, `cart.total`, `cart.empty`, `cart.browse`, `common.feedback.*`.

## 8. References
- Product Spec §E · Brand Spec §4 rule 3, §8.1, §12 · Technical Spec §4.2.
- Code: `src/app/checkout/page.tsx`, `src/app/checkout/unavailable/page.tsx`, `src/features/checkout/` (`Checkout.tsx`, `CheckoutFlow.tsx`, `AddressPicker.tsx`, `AddressForm.tsx`, `actions.ts`, `validate.ts`), `src/api/addresses.ts`, `db/migrations/004_addresses.sql`, `src/features/feedback/`, `src/components/Notice/`.

## 9. Open questions
- None open for v1. Order creation, confirmation and delivery cost wait on a gateway and F-16.

## 10. Decisions and implementation notes
- (decided 2026-12-25) Sign-in is required at checkout: browsing and the cart need no account; «ادامه‌ی خرید» asks for phone + code (F-10) first.
- Phase 2 went straight from the cart to `/checkout/unavailable`; since Phase 5 (2026-12-26) the cart goes to `/checkout` (delivery step) first.
- The user id always comes from the session; address ids from the browser are only matched within that user's rows. The user row is locked while adding, so parallel submits can't pass 10.
- The address step needs a selected address but none is sent anywhere yet: no order row, no address on the unavailable page.
