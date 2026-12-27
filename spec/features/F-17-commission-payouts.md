# F-17 Commission and payouts

**Status:** blocked — until online payment. Built: the plans stated on `/sell` (F-03); each artist's plan (`artists.plan`, default Studio) and the plan's commission copied onto every order line when an order is recorded (F-09.R12); the team's commission income on the admin overview (F-21.R3). Not built: wallet, payouts, plan-fee billing, plan choice by the artist. · **Phase:** after payments · **Depends on:** F-09, F-11, F-12 · **Used by:** F-03

## 1. Summary
Two plans: «استودیو» 490,000 Toman a month + 10% per sale, «حرفه‌ای» 1,490,000 Toman a month + 4% per sale. Income collects in the artist's Dastineh wallet and is settled monthly; the plan fee is deducted from the wallet. Artists see the commission and their net amount on every order. Payout details are asked for only when earnings first become payable, stored encrypted and never shown in full. Plans and policy are decided and shown on `/sell`; the rest waits for payments.

## 2. Definitions
- **plan** — «استودیو» (490,000 Toman/month, 10%) or «حرفه‌ای» (1,490,000 Toman/month, 4%); Pro pays off above ~16.7M Toman of monthly sales.
- **commission** — the plan's percentage of a sold work's amount, Dastineh's share.
- **wallet** — «کیف پول دستینه», the artist's Dastineh balance: net sales in, plan fee out; paid out to the artist's bank account once a month.
- **return window** — 7 days after delivery, for a damaged work or one not as described.
- **net amount** — what the artist earns on an order after the commission.
- **payable** — earnings ready to be paid to the artist.
- **payout details** — the artist's details for receiving money (fields to be decided).
- **payout** — a payment from Dastineh to the artist.

## 3. Users and entry points
- Artists, on each order and on earnings in their dashboard (F-12); the payout-details request when earnings first become payable.
- Visitors, on the fees statement of the artist landing (F-03).

## 4. Requirements
- **F-17.R1** Two plans exactly as defined above; the artist picks one. (changed 2026-12-26: was "joining and listing MUST be free"; replaced by the two paid plans the owner decided.)
- **F-17.R2** Commission MUST be charged only when a piece sells; the monthly fee MUST be deducted from the wallet, never charged up front at sign-up. (changed 2026-12-26: was a single 15% commission; now the plan's 10% or 4%, plus the plan fee from the wallet.)
- **F-17.R2a** The wallet MUST be paid out to the artist's bank account once a month, after the commission is taken.
- **F-17.R2b** Returns within the 7-day window MUST be collected by the Dastineh courier; the sale's commission is reversed.
- **F-17.R3** Every order MUST show the artist the commission and their net amount.
- **F-17.R4** Amounts in Toman with Persian digits (Tech §1.4).
- **F-17.R5** Payout details MUST NOT be asked at sign-up (F-10/F-11) or at any earlier point; they are asked only when earnings first become payable.
- **F-17.R6** Payout details MUST be stored encrypted and never shown in full after entry (Tech §5.4).
- **F-17.R7** Payout details MUST be visible only to their owner (Tech §5.3).
- **F-17.R8** v1 has no payment gateway (Tech §4.2); a future gateway MUST be Iranian (Shaparak-connected).
- **F-17.R9** Fee wording MUST state only these facts and MUST NOT promise orders or income (Brand §3).
- **F-17.R10** The artist landing `/sell` MUST show both plans (name, monthly fee in Toman, commission), the break-even note «اگر ماهانه بیش از ۱۶٫۷ میلیون تومان بفروشید، طرح حرفه‌ای برایتان به‌صرفه‌تر است.» and the «تسویه» and «مرجوعی» terms (`SellTerms`, F-03).
- **F-17.R11** (2026-12-27) Each artist MUST have a plan (`artists.plan`: `studio` or `pro`, default `studio`). When an order is recorded, each line keeps the commission of its artist's plan at that moment (`order_items.commission_pct`: Studio 10, Pro 4, from `src/lib/plans.ts`), so a later plan change never rewrites past orders. Dastineh's income is the sum of `price × qty × commission_pct / 100` over paid, shipped and delivered orders (F-21.R3). The artist cannot choose or change the plan yet; the team sees it in the admin «هنرمندان» list.

## 5. Use cases
- **F-17.UC1** (was UC-5) Given an artist has received their first order, When earnings become payable, Then they are asked for payout details — and not before.
- **F-17.UC2** Given an artist with a sold work, When they open the order, Then they see the amount, their plan's commission and their net amount.

## 6. Acceptance criteria
- [x] F-17.R1, R9, R10: plan names, fees, commissions and policy titles on `/sell` (F-03, `e2e/landings.spec.ts`, `src/copy/copy.test.ts`).
- [ ] F-17.R10: break-even note shown on `/sell` (no test yet).
- [ ] F-17.R2–R2b: wallet, monthly payout, returns (after payments; only the wording is tested today).
- [ ] F-17.R3–R4, UC2: commission and net on every order (unit test of the calculation, e2e on the order).
- [ ] F-17.R5, UC1: sign-up and onboarding never ask for payout details (e2e).
- [ ] F-17.R6–R7: stored encrypted; only a masked form is ever returned (api test).
- [x] F-17.R11: an order line keeps the artist's plan commission (Pro → 4) (`src/api/orders.test.ts`); income from commissions on the overview (`src/api/adminOverview.test.ts`).

## 7. Copy keys
`sell.terms.*` (`plans`, `perMonth`, `commission`, `plansNote`, `items` «تسویه» and «مرجوعی»). New copy needed (translation-quality review): commission and net labels on orders, payout-details form, masked-details display.

## 8. References
- Product Spec §A.3, §C.6, §F.1, UC-5, Decisions log · Brand Spec §3 · Technical Spec §4.2, §5.3–5.4 · Code: `src/copy/sell.ts`, `src/components/SellTerms/SellTerms.tsx`, `src/lib/money.ts`, `src/lib/plans.ts` (`COMMISSION` Studio 10 / Pro 4, `PLAN_FEE` 490,000 / 1,490,000 Toman), `src/api/orders.ts`, `src/api/adminOverview.ts` (income), `db/migrations/007_orders.sql` (`artists.plan`, `order_items.commission_pct`) · Plan "Later phases", Phases 3–4.

## 9. Open questions
- Is the commission taken from the work's price only, or also from shipping (F-16)?
- What happens when the wallet can't cover the monthly fee (a quiet month)? Carry over, or pause listings?
- Can an artist switch plans mid-month?
- How is the net amount rounded to whole Toman?
- What makes earnings payable (on delivery? after the 7-day return window?)
- Payouts go to a bank account (`sell.terms.items` «تسویه»): which details are asked (e.g. Sheba number, account holder's name), and how is a mismatch handled?

## 10. Decisions and implementation notes
- (2026-12-26) Plans and policy decided by the owner and shown on `/sell` (`src/copy/sell.ts`): «استودیو» 490,000 Toman/month + 10%, «حرفه‌ای» 1,490,000 Toman/month + 4%; income after commission collects in «کیف پول دستینه» and is paid to the artist's bank account once a month; the plan fee is deducted from the wallet. This answers the earlier ruling on "monthly charged in their wallet". The old single 15% commission is gone.
- (changed 2026-12-27) Orders are recorded as awaiting payment (F-09.R12), with the plan's commission on every line, but there is no gateway in v1 (Product §E.4), so UC1, UC2 and the wallet only start once online payment goes live; the feature stays blocked.
- `PLAN_FEE` in `src/lib/plans.ts` matches the fees on `/sell` but nothing uses it yet: plan fees are not billed and not part of the admin's income figure.
