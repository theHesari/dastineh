# F-17 Commission and payouts

**Status:** planned — blocked until online payment (no orders in v1) · **Phase:** after payments · **Depends on:** F-09, F-11, F-12 · **Used by:** F-03

## 1. Summary
Two plans: «استودیو» 490,000 Toman a month + 10% per sale, «حرفه‌ای» 1,490,000 Toman a month + 4% per sale. Income collects in the artist's Dastineh wallet and is settled monthly; the plan fee is deducted from the wallet. Artists see the commission and their net amount on every order. Payout details are asked for only when earnings first become payable, stored encrypted and never shown in full.

## 2. Definitions
- **plan** — «استودیو» (490,000 Toman/month, 10%) or «حرفه‌ای» (1,490,000 Toman/month, 4%); Pro pays off above ~16.7M Toman of monthly sales.
- **commission** — the plan's percentage of a sold work's amount, Dastineh's share.
- **wallet** — the artist's Dastineh balance: net sales in, plan fee out; settled once a month.
- **return window** — 7 days after delivery, for a damaged work or one not as described.
- **net amount** — what the artist earns on an order after the commission.
- **payable** — earnings ready to be paid to the artist.
- **payout details** — the artist's details for receiving money (fields to be decided).
- **payout** — a payment from Dastineh to the artist.

## 3. Users and entry points
- Artists, on each order and on earnings in their dashboard (F-12); the payout-details request when earnings first become payable.
- Visitors, on the fees statement of the artist landing (F-03).

## 4. Requirements
- **F-17.R1** Two plans exactly as defined above; the artist picks one.
- **F-17.R2** Commission MUST be charged only when a piece sells; the monthly fee MUST be deducted from the wallet, never charged up front at sign-up.
- **F-17.R2a** The wallet MUST be settled once a month.
- **F-17.R2b** Returns within the 7-day window MUST be collected by the Dastineh courier; the sale's commission is reversed.
- **F-17.R3** Every order MUST show the artist the commission and their net amount.
- **F-17.R4** Amounts in Toman with Persian digits (Tech §1.4).
- **F-17.R5** Payout details MUST NOT be asked at sign-up (F-10/F-11) or at any earlier point; they are asked only when earnings first become payable.
- **F-17.R6** Payout details MUST be stored encrypted and never shown in full after entry (Tech §5.4).
- **F-17.R7** Payout details MUST be visible only to their owner (Tech §5.3).
- **F-17.R8** v1 has no payment gateway (Tech §4.2); a future gateway MUST be Iranian (Shaparak-connected).
- **F-17.R9** Fee wording MUST state only these facts and MUST NOT promise orders or income (Brand §3).

## 5. Use cases
- **F-17.UC1** (was UC-5) Given an artist has received their first order, When earnings become payable, Then they are asked for payout details — and not before.
- **F-17.UC2** Given an artist with a sold work, When they open the order, Then they see the amount, their plan's commission and their net amount.

## 6. Acceptance criteria
- [x] F-17.R1, R9: plans and policies on `/sell` (F-03, `e2e/landings.spec.ts`, `src/copy/copy.test.ts`).
- [ ] F-17.R2–R2b: wallet, monthly settlement, returns (after payments).
- [ ] F-17.R3–R4, UC2: commission and net on every order (unit test of the calculation, e2e on the order).
- [ ] F-17.R5, UC1: sign-up and onboarding never ask for payout details (e2e).
- [ ] F-17.R6–R7: stored encrypted; only a masked form is ever returned (api test).

## 7. Copy keys
`sell.terms.*`. New copy needed (translation-quality review): commission and net labels on orders, payout-details form, masked-details display.

## 8. References
- Product Spec §A.3, §C.6, §F.1, UC-5, Decisions log · Brand Spec §3 · Technical Spec §4.2, §5.3–5.4 · Code: `src/copy/sell.ts`, `src/lib/money.ts` · Plan "Later phases", Phases 3–4.

## 9. Open questions
- Is the commission taken from the work's price only, or also from shipping (F-16)?
- What happens when the wallet can't cover the monthly fee (a quiet month)? Carry over, or pause listings?
- Can an artist switch plans mid-month?
- (Ruling, 2026-12-26) The owner's answer "monthly charged in their wallet" is read as: monthly settlement through the wallet, plan fee deducted from it. Confirm.
- How is the net amount rounded to whole Toman?
- What makes earnings payable (on delivery? after the 7-day return window?)
- Which payout details are asked (e.g. Sheba number, account holder's name), and how is a mismatch handled?
- With no gateway in v1 no order is created (Product §E.4), so how can UC1 occur before payments go live?
