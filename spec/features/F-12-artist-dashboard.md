# F-12 Artist dashboard

**Status:** planned — Phase 3 shows works only; orders and earnings wait for online payment · **Phase:** 3 (works), after payments (orders, earnings) · **Depends on:** F-10, F-11 · **Used by:** F-13, F-16, F-17

## 1. Summary
The artist's workspace after sign-in: their orders, their works and their earnings — nothing more in v1. Each order shows Dastineh's 15% commission and the artist's net amount, so the fee is never a surprise. Payout details are asked for only when earnings first become payable; the payouts themselves are F-17.

## 2. Definitions
- **orders** — sales of the artist's works, each with its status and amounts.
- **works** — the artist's works, published or not («کارهای من»).
- **earnings** — what the artist has made: per-order gross, commission and net.
- **commission** — 15% of a sale, taken only when a piece sells (F-17).
- **net amount** — sale amount minus commission.
- **payout details** — where the artist is paid; asked for once, before the first payout.

## 3. Users and entry points
- Signed-in artists (F-10), after publishing their first work (F-11) or from sign-in.

## 4. Requirements
- **F-12.R1** The dashboard MUST have three parts only: orders, works, earnings (Product Spec §C.5).
- **F-12.R2** Every order MUST show the commission (15%) and the artist's net amount (Product Spec §F.1).
- **F-12.R3** Amounts MUST be in Toman with Persian digits, bidi-isolated (Technical Spec §1.4).
- **F-12.R4** The artist MUST be able to mark an order «آماده‌ی ارسال»; nothing more is needed from them for shipping (Product Spec §F.2; F-16).
- **F-12.R5** Works MUST list the artist's works and let them add a new one (F-11).
- **F-12.R6** Payout details MUST be requested only when earnings first become payable — never at sign-up or before (Product Spec §C.6, UC-5).
- **F-12.R7** Payout details MUST be stored encrypted and never shown in full after entry (Technical Spec §5.4).
- **F-12.R8** Buyer personal data MUST be shown only where that order needs it (Technical Spec §5.3).
- **F-12.R9** Seller screens use `indigo` as the primary; never a `seal` primary (Brand Spec §5 rule 2).
- **F-12.R11** The dashboard MUST show the artist's story as buyers see it (craft, city, first lines) with «ویرایش معرفی» to `/dashboard/about` (Phase 6).
- **F-12.R10** Copy MUST say «کار» (never «محصول») and «مشتری» for the artist's customers (Brand glossary).
- **F-12.R11** No verse in the dashboard (Brand Spec §4 rule 3).
- **F-12.R12** Status MUST NOT rely on color alone (Technical Spec §2.5).

## 5. Use cases
- **F-12.UC1 (was UC-5)** Given an artist has received their first order, When earnings become payable, Then they are asked for payout details — and not before.
- **F-12.UC2** Given an order for a ۴۸۰٬۰۰۰ Toman work, When the artist opens it, Then they see the 15% commission and their net amount.
- **F-12.UC3** Given a new order, When the artist has packed it and marks «آماده‌ی ارسال», Then the order shows that status.

## 6. Acceptance criteria
- [ ] F-12.R1: only orders, works, earnings in navigation (e2e).
- [ ] F-12.R2, UC2: commission and net per order (unit on the money calculation + e2e).
- [ ] F-12.R4, UC3: status change persisted (api + e2e).
- [ ] F-12.R6, UC1: no payout prompt before earnings are payable (e2e).
- [ ] F-12.R7: payout details encrypted at rest, masked on screen (api test).
- [ ] F-12.R9: one `indigo` primary per screen, no `seal` primary (e2e).
- [ ] axe clean on each part (e2e).

## 7. Copy keys
`common.toman`. New copy needed (translation-quality review): section titles (orders, «کارهای من», earnings), commission and net labels, order statuses (Product Spec quotes «آماده‌ی ارسال»), payout-details prompt and form labels, empty states.

## 8. References
- Product Spec §C.5, §C.6, §F.1, §F.2, UC-5 · Brand Spec §3 (glossary), §4 rule 3, §5 rule 2 · Technical Spec §1.4, §2.5, §5.3, §5.4.
- Code: none yet; `src/lib/money.ts` for amounts.

## 9. Open questions
- Payments are not live in v1 and no order is created (Product Spec §E.4, F-09.R3). Until payments go live there are no orders or earnings — what does the dashboard show, and when can UC-5 happen?
- When do earnings become "payable" (on delivery, after a return window)?
- Commission rounding on amounts not divisible to a whole Toman.
- Which payout details are collected (card number, Sheba/IBAN, holder name)?
- Does the artist see the buyer's address, given shipping is Dastineh-managed (F-16)?
- Where the artist sees verification status (F-13: «در انتظار دریافت نمونه» → «در حال بررسی» → «تأیید شد»): here, or elsewhere?
- Can the artist unpublish or edit a work from here?

## 10. Implementation notes (Phase 3)
- `/dashboard` shows «کارهای من» with «کار تازه بگذارید» (`indigo`), the success alert after publishing, sign-out, and a note that orders and earnings appear once online payment is live. Signed-in users without an artist profile are pointed to «فروش در دستینه». Edit/unpublish: not yet.
