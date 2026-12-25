# F-09 Checkout and payment-unavailable

**Status:** partly built · **Phase:** 1 (notice page), 2 (address step) · **Depends on:** F-08, F-10 · **Used by:** F-16, F-17

## 1. Summary
Turning a cart into an order. In v1 there is no payment gateway: checkout collects the delivery address, then the pay action opens a calm page explaining online payment is coming soon. No order is created and the cart stays intact.

## 2. Definitions
- **checkout** — the steps from cart to confirmation: address → payment → confirmation.
- **delivery address** — recipient name, phone, province, city, street address, postal code.
- **payment-unavailable page** — `/checkout/unavailable`, the notice shown instead of a gateway.

## 3. Users and entry points
- Buyers, from the cart (F-08) «ادامه‌ی خرید» button.

## 4. Requirements
- **F-09.R1** Checkout has as few steps as possible: address, then pay.
- **F-09.R2** The address form asks only for the delivery address fields; a signed-in buyer's last address is prefilled (F-10).
- **F-09.R3** The pay action routes to `/checkout/unavailable`; no order is created; the cart is unchanged.
- **F-09.R4** The notice page shows its title, explanation, «بازگشت به سبد» (primary) and «ادامه‌ی گشت‌وگذار»; no verse (transactional flow).
- **F-09.R5** Prices and totals in Toman with Persian digits.

## 5. Use cases
- **F-09.UC1** Given a buyer with items in the cart, When they fill the address and tap «پرداخت», Then they see the payment-unavailable page and their cart still holds the same items.

## 6. Acceptance criteria
- [x] F-09.R4: `e2e/checkout-unavailable.spec.ts`.
- [ ] F-09.R1–R3, R5, UC1: Phase 2.

## 7. Copy keys
`checkout.payment.*`; new in Phase 2: address form labels, step titles, «پرداخت».

## 8. References
- Product Spec §E · Technical Spec §4.2 · Code: `src/app/checkout/unavailable/page.tsx`, `src/components/Notice/`.

## 9. Open questions
- (decided 2026-12-25) Sign-in is required at checkout: browsing and the cart need no account; «ادامه‌ی خرید» asks for phone + code (F-10) first.

## 10. Implementation notes (Phase 2)
- With no orders and sign-in in Phase 3, the cart's «ادامه‌ی خرید» goes straight to `/checkout/unavailable`; F-09.R1–R2 (address step) wait for online payment.
