# F-17 Commission and payouts

**Status:** partly built — plans and the earnings view are built; the wallet and payouts stay offline until online payment. Built: the plans stated on `/sell` (F-03); the artist chooses or changes their plan in «حساب من» (R12); every artist's plan history (`plan_changes`); the plan's commission copied onto every order line when an order is recorded (F-09.R12); subscription income by the day (R13); sales, commission, subscription and net for the artist (F-12.R22) and the team (F-21.R3, R14). Not built: the wallet, monthly payouts, payout details, actually collecting the plan fee. · **Phase:** 8 (plans, earnings view), after payments (wallet, payouts) · **Depends on:** F-09, F-11, F-12 · **Used by:** F-03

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
- **F-17.R1** Two plans exactly as defined above; the artist picks one. (changed 2026-12-26: was "joining and listing MUST be free"; replaced by the two paid plans the owner decided.) (changed 2026-12-27: the artist chooses and changes it themselves in «حساب من», R12; a new artist starts on Studio.)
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
- **F-17.R11** (2026-12-27) Each artist MUST have a plan (`artists.plan`: `studio` or `pro`, default `studio`). When an order is recorded, each line keeps the commission of its artist's plan at that moment (`order_items.commission_pct`: Studio 10, Pro 4, from `src/lib/plans.ts`), so a later plan change never rewrites past orders. Dastineh's income is the sum of `price × qty × commission_pct / 100` over paid, shipped and delivered orders (F-21.R3). The team sees the plan in the admin «هنرمندان» list and on the artist's page (F-21.R14). (changed 2026-12-27: the artist now chooses the plan, R12; Dastineh's income also counts subscription fees, R13.)
- **F-17.R12** (owner, 2026-12-27) In «حساب من» («طرح من», `PlanPicker`) the artist MUST see both plans side by side — name, «<fee> تومان در ماه», «کارمزد <n>٪ از هر فروش» — with the current one marked «طرح فعلی شما» and the other offering «تغییر به <name>». Switching asks first («طرح شما به <name> تغییر کند؟», «بله، تغییر کند») and then says «طرح شما به <name> تغییر کرد.». The change takes effect at once for new sales only: lines already recorded keep their commission (R11); the monthly fee counts by the day from the change (note «طرح تازه از همین لحظه روی فروش‌های بعدی اعمال می‌شود؛ هزینه‌ی ماهانه به نسبت روزهای باقی‌مانده حساب می‌شود.»). The plan is taken from the session's own artist only (`choosePlan` → `changePlan`, `src/api/plans.ts`); choosing the current plan again changes nothing. Each change writes a row to `plan_changes` (who, when) and to the activity log (F-21.R12). (changed 2026-12-28: a new artist no longer starts on Studio silently — they choose in the plan step, R14.)
- **F-17.R14** (owner, 2026-12-28) A new artist MUST choose Studio or Pro in the plan step («طرحتان را انتخاب کنید», `PlanStep`), after the story (F-11.R14) and before the first work: the two «طرح من» panels as radios with nothing picked, the note, and one indigo «ادامه»; without a pick it says «یکی از دو طرح را انتخاب کنید.». The step is shown in place on `/dashboard/works/new` and on `/dashboard` until a plan is chosen (not on an address of its own: see §10). The choice is stored through `changePlan` (one `plan_changes` row, the activity log), says «طرح <name> برایتان ثبت شد.», and the page turns into the first-work form (or the account). `ensureArtist` creates profiles with `plan_chosen = false` and no plan row; `getOwnPlan` is null until the choice; `publishWork` refuses to publish before it. Artists who existed before (sample data included) keep their plan (`artists.plan_chosen` defaults to true, migration 009). Once chosen the step never shows again; switching is R12.
- **F-17.R13** (2026-12-27) Subscription income MUST be counted from the plan history: each span between two plan changes (the last one up to now) × that plan's monthly fee ÷ 30 per day, clipped to the period asked (`subscriptionIncome`, `src/api/plans.ts`; fees 490,000 / 1,490,000 Toman). Dastineh's income = commission (R11) + subscription (F-21.R3). This is an earned figure only: no fee is collected until the wallet exists (R2).

## 5. Use cases
- **F-17.UC1** (was UC-5) Given an artist has received their first order, When earnings become payable, Then they are asked for payout details — and not before.
- **F-17.UC2** Given an artist with a sold work, When they open the order, Then they see the amount, their plan's commission and their net amount.
- **F-17.UC3** Given an artist on Studio, When they press «تغییر به حرفه‌ای» in «حساب من» and confirm, Then Pro is marked as their plan, new sales take 4%, and lines already recorded keep 10%.

## 6. Acceptance criteria
- [x] F-17.R1, R9, R10: plan names, fees, commissions and policy titles on `/sell` (F-03, `e2e/landings.spec.ts`, `src/copy/copy.test.ts`).
- [ ] F-17.R10: break-even note shown on `/sell` (no test yet).
- [ ] F-17.R2–R2b: wallet, monthly payout, returns (after payments; only the wording is tested today).
- [ ] F-17.R3–R4, UC2: commission and net on every order (unit test of the calculation, e2e on the order).
- [ ] F-17.R5, UC1: sign-up and onboarding never ask for payout details (e2e).
- [ ] F-17.R6–R7: stored encrypted; only a masked form is ever returned (api test).
- [x] F-17.R11: an order line keeps the artist's plan commission (Pro → 4) (`src/api/orders.test.ts`); income from commissions on the overview (`src/api/adminOverview.test.ts`).
- [x] F-17.R12, UC3: switch plan after the confirm in «حساب من» (`e2e/admin-ops.spec.ts` «an artist switches plan»); the change is recorded in `plan_changes` and the activity log, the same plan again changes nothing (`src/api/plans.test.ts`).
- [ ] F-17.R12: past lines keep their commission after a switch (not covered by a test).
- [x] F-17.R14: plan step at sign-up — nothing preselected, «ادامه» without a pick refused, Pro recorded with one `plan_changes` row, step not shown again (`e2e/onboarding.spec.ts`); a new artist has no plan until they choose, Studio is recorded as a choice, existing artists keep theirs (`src/api/plans.test.ts`); the action requires a plan, records it once, sends a non-artist to the story step (`src/features/plan/actions.test.ts`).
- [x] F-17.R13: subscription income from plan spans by the day (`src/api/plans.test.ts`); income = commission + subscription (`src/api/adminOverview.test.ts`).

## 7. Copy keys
`sell.terms.*` (`plans`, `perMonth`, `commission`, `plansNote`, `items` «تسویه» and «مرجوعی»); `ops.plan.*` (`title`, `sub`, `names`, `monthly`, `commission`, `current`, `switchTo`, `note`, `confirm`, `confirmYes`, `changed`), `ops.artist.figures.*`, `ops.income.split`. New copy needed (translation-quality review): commission and net labels on orders, payout-details form, masked-details display.

## 8. References
- Product Spec §A.3, §C.6, §F.1, UC-5, Decisions log · Brand Spec §3 · Technical Spec §4.2, §5.3–5.4 · Code: `src/copy/sell.ts`, `src/components/SellTerms/SellTerms.tsx`, `src/lib/money.ts`, `src/lib/plans.ts` (`COMMISSION` Studio 10 / Pro 4, `PLAN_FEE` 490,000 / 1,490,000 Toman), `src/api/orders.ts`, `src/api/adminOverview.ts` (income), `src/api/plans.ts` (`changePlan`, `listPlanHistory`, `subscriptionIncome`), `src/features/plan/{PlanPicker.tsx,actions.ts}`, `src/api/artists.ts` (`ensureArtist`), `src/api/adminDetails.ts` (`getArtistOps`), `db/migrations/007_orders.sql` (`artists.plan`, `order_items.commission_pct`), `db/migrations/008_operations.sql` (`plan_changes`), `src/db/seedBusiness.ts` (`seedPlanHistory`) · Tests: `src/api/plans.test.ts`, `e2e/admin-ops.spec.ts` · Plan "Later phases", Phases 3–4.

## 9. Open questions
- Is the commission taken from the work's price only, or also from shipping (F-16)?
- What happens when the wallet can't cover the monthly fee (a quiet month)? Carry over, or pause listings?
- How is the net amount rounded to whole Toman?
- What makes earnings payable (on delivery? after the 7-day return window?)
- Payouts go to a bank account (`sell.terms.items` «تسویه»): which details are asked (e.g. Sheba number, account holder's name), and how is a mismatch handled?

## 10. Decisions and implementation notes
- (2026-12-26) Plans and policy decided by the owner and shown on `/sell` (`src/copy/sell.ts`): «استودیو» 490,000 Toman/month + 10%, «حرفه‌ای» 1,490,000 Toman/month + 4%; income after commission collects in «کیف پول دستینه» and is paid to the artist's bank account once a month; the plan fee is deducted from the wallet. This answers the earlier ruling on "monthly charged in their wallet". The old single 15% commission is gone.
- (changed 2026-12-27) Orders are recorded as awaiting payment (F-09.R12), with the plan's commission on every line, but there is no gateway in v1 (Product §E.4), so UC1, UC2 and the wallet only start once online payment goes live; the feature stays blocked.
- (changed 2026-12-27) `PLAN_FEE` in `src/lib/plans.ts` is shown in «طرح من»; `subscriptionIncome` repeats the two fees in its SQL (490,000 / 1,490,000). Plan fees are counted as earned income, not billed.
- (owner, 2026-12-27) Artists choose their plan and may switch mid-month: the change counts from that moment for new sales, and the monthly fee is prorated by the day (answers "Can an artist switch plans mid-month?").
- (2026-12-28) The plan step lives in place rather than at its own address: with Next 16's client router, a page that once redirected (during sign-up `/dashboard/works/new` → `/dashboard/about`) is replayed from memory on later client navigations, with no request; sign-in now sends a new artist straight to the story step (`firstStop`, `src/features/auth/actions.ts`) and nothing on the way to the first work redirects.
- (2026-12-27) Every artist's plan history lives in `plan_changes` (migration 008 starts each existing artist on their plan from the migration; sample data back-dates it, Technical §11.2).
