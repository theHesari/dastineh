# F-12 Artist dashboard

**Status:** partly built — «حساب من»: works, hidden works, story, verification, «طرح من» (plan choice), the user's own orders («سفارش‌های من»), the artist's sales, commission, subscription and net («سفارش‌ها و درآمد») and sign-out are built; per-order earnings, «آماده‌ی ارسال» and payout details wait for online payment · **Phase:** 3 (works), 4 (verification panel), 6 (story panel), 8 (plan, earnings totals), after payments (per-order earnings, payouts) · **Depends on:** F-10, F-11 · **Used by:** F-13, F-16, F-17

## 1. Summary
«حساب من» (`/dashboard`), the account page after sign-in. For an artist: their works, their story as buyers read it, their verification status, their plan (F-17), and their sales and earnings so far; for a buyer: the basket and an invitation to sell. Anyone who has ordered also sees «سفارش‌های من». Each sale will show Dastineh's commission for the artist's plan (Studio 10%, Pro 4%) and the artist's net amount, so the fee is never a surprise. Payout details are asked for only when earnings first become payable; the payouts themselves are F-17.

## 2. Definitions
- **orders** — sales of the artist's works, each with its status and amounts (not built for artists; the team sees all orders in F-21).
- **my orders** — «سفارش‌های من»: the signed-in user's own purchases (F-09.R12), newest first (F-12.R21).
- **account head** — `AccountHead`: photo, name, craft · city, badge and the page's actions, over a thin rule.
- **works** — the artist's works that buyers can see («کارهای من»).
- **hidden works** — the artist's works the Dastineh team has hidden (F-18); listed apart, by title only.
- **story panel** — «درباره‌ی من»: the story as buyers see it (F-11.R14); craft and city sit in the account head.
- **verification panel** — «دست‌ساز تأییدشده»: the artist's verification request and status (F-13).
- **earnings** — what the artist has made: sales, commission, subscription and net, as totals (R22); per-order gross, commission and net are not built.
- **subscription** — the plan's monthly fee counted by the day from the plan history (F-17.R13).
- **commission** — the artist's plan rate of a sale (Studio 10%, Pro 4%; `src/lib/plans.ts`), taken only when a piece sells (F-17).
- **net amount** — sale amount minus commission; in the totals (R22) also minus the subscription.
- **payout details** — where the artist is paid; asked for once, before the first payout.

## 3. Users and entry points
- Signed-in artists (F-10), after publishing a work (F-11, `/dashboard?published=<id>`) or from sign-in.
- Everyone signed in, from the header «حساب من» (F-10.R15).
- Signed-in users without an artist profile see the buyer view with a band to «فروش در دستینه» (`/go/sell`).

## 4. Requirements
- **F-12.R1** The artist's dashboard MUST show, in this order: the account head, the success note (after publishing), works («کارهای من») with hidden works under them (when there are any), «درباره‌ی من», «دست‌ساز تأییدشده», «طرح من», «سفارش‌های من» (only when the artist has ordered something themselves), and «سفارش‌ها و درآمد» with the earnings totals and the wallet note (R22) (changed 2026-12-26: the verification panel (F-13, Phase 4) and the story panel (Phase 6) were added to the three parts of Product Spec §C.5) (changed 2026-12-27: account head first; «سفارش‌های من» added; «طرح من» added and «سفارش‌ها و درآمد» shows the totals instead of «later»).
- **F-12.R2** Every order MUST show the commission (the artist's plan rate: Studio 10%, Pro 4%) and the artist's net amount (Product Spec §F.1). Not built for artists; the rate is already copied onto each order line (`order_items.commission_pct`, F-09.R12). (changed 2026-12-27: plan-based, not 15%)
- **F-12.R3** Amounts MUST be in Toman with Persian digits, bidi-isolated (Technical Spec §1.4).
- **F-12.R4** The artist MUST be able to mark an order «آماده‌ی ارسال»; nothing more is needed from them for shipping (Product Spec §F.2; F-16). Not built.
- **F-12.R5** Works MUST list the artist's visible works as product cards in three equal columns (`ResultsGrid fill`, one column on phones); «کار تازه بگذارید» (F-11) sits in the account head. With no works, the empty state «هنوز کاری منتشر نکرده‌اید.» shows text only — no button, since the head carries the action. (changed 2026-12-27: action moved to the head)
- **F-12.R6** Payout details MUST be requested only when earnings first become payable — never at sign-up or before (Product Spec §C.6, UC-5). Not built; nothing asks for payout details today.
- **F-12.R7** Payout details MUST be stored encrypted and never shown in full after entry (Technical Spec §5.4). Not built.
- **F-12.R8** Buyer personal data MUST be shown only where that order needs it (Technical Spec §5.3).
- **F-12.R9** Seller screens use `indigo` as the primary; never a `seal` primary (Brand Spec §5 rule 2).
- **F-12.R10** Copy MUST say «کار» (never «محصول») and «مشتری» for the artist's customers (Brand glossary).
- **F-12.R11** The dashboard MUST show the artist's story as buyers see it under «درباره‌ی من» («داستانی که در صفحه‌تان می‌خوانند.»), with «ویرایش معرفی» (ghost, indigo) to `/dashboard/about`; craft and city show in the account head; with no story yet it shows `about.sub` instead (Phase 6). (changed 2026-12-27: section title «درباره‌ی من»; craft and city in the head)
- **F-12.R12** Status MUST NOT rely on color alone (Technical Spec §2.5).
- **F-12.R13** No verse in the dashboard (Brand Spec §4 rule 3) (renumbered 2026-12-26: was a second R11; the story requirement took R11).
- **F-12.R14** Works the team has hidden MUST be listed apart, with «تیم دستینه این کارها را پنهان کرده است. فعلاً خریدارها آن‌ها را نمی‌بینند.», and never mixed into «کارهای من».
- **F-12.R15** After publishing, the dashboard MUST show the success alert «کارتان منتشر شد.» (F-11.R12) once: the address drops `?published` right away (`ForgetPublished`), so reload or Back doesn't show it again. (changed 2026-12-27: shown once)
- **F-12.R16** The dashboard MUST offer sign-out «خروج» (a text button in the account head); afterwards `/dashboard` sends the visitor to sign-in.
- **F-12.R17** A signed-in user without an artist profile MUST see the buyer view: the account head (person icon, name, «خروج»), «سفارش‌های من» first when they have orders, «سبد خرید» («کارهایی که برای خرید برداشته‌اید.») with «دیدن سبد» to `/cart`, and the «هنرمند هستید؟» band (`SideBand`) with «هنوز صفحه‌ی هنرمند ندارید. …» and «فروش در دستینه» to `/go/sell`. (changed 2026-12-27: was a pointer to /sell)
- **F-12.R18** The verification panel MUST follow F-13.R4 and F-13.R10: one status, and a request button only when none is open. A verified artist with no request row (seeded, or verified by the team directly) shows «تأیید شد», never the request button. (changed 2026-12-27: verified-without-request fallback)
- **F-12.R19** When every work of the artist is hidden, the empty state says so («فعلاً هیچ کارتان دیده نمی‌شود؛ …») instead of «هنوز کاری منتشر نکرده‌اید.» (Phase 7).
- **F-12.R20** (owner's pick 2026-12-27, kit «حساب من» option الف) `/dashboard` («حساب من») is built from kit pieces: `AccountHead` — workshop photo (72px, 12px corners; person icon without one), name, craft · city and the verified badge, with «کار تازه بگذارید» (indigo primary), «دیدن صفحه‌ی من» (to their public page) and «خروج» — over a thin rule; then margin sections (`Section`, titles in first person, lines with «شما»): «کارهای من» («آنچه خریدارها می‌بینند.», works in three columns, hidden works listed under them), «درباره‌ی من» (the story, «ویرایش معرفی»), «دست‌ساز تأییدشده» (status or the request), «طرح من» («هزینه‌ی ماهانه و کارمزد هر فروش.», R22), «سفارش‌ها و درآمد» («فروش‌های پرداخت‌شده‌ی کارهای شما و آنچه به شما می‌رسد.», R22); «سفارش‌های من» joins when the user has orders (R21), between «طرح من» and «سفارش‌ها و درآمد». Section subs: «آنچه خریدارها می‌بینند.», «داستانی که در صفحه‌تان می‌خوانند.», «نشانِ تأییدی که کنار نامتان می‌آید.», «هزینه‌ی ماهانه و کارمزد هر فروش.», «فروش‌های پرداخت‌شده‌ی کارهای شما و آنچه به شما می‌رسد.». A signed-in buyer without an artist profile gets the head with «خروج», «سبد خرید» with «دیدن سبد», and the «هنرمند هستید؟» band (`SideBand`) to `/go/sell`. (changed 2026-12-27: was a centred column of tinted panels.) (changed 2026-12-27: «طرح من» added; «سفارش‌ها و درآمد» no longer «به‌زودی.», see R22.)
- **F-12.R21** (2026-12-27) Anyone signed in who has orders MUST see «سفارش‌های من» («آنچه خریده‌اید و اینکه به کجا رسیده است.»): one row per order, newest first (up to 50) — «سفارش <n>، <date>» (Persian calendar), the titles ordered, the total in Toman and the status as a pill with words (`common.orderStatus`: «در انتظار پرداخت», «پرداخت‌شده», …). Buyers see it first; artists see it after «طرح من» (changed 2026-12-27: was after verification). Only the user's own orders (`listMyOrders`, user from the session). With no orders the section is absent.
- **F-12.R22** (owner, 2026-12-27) An artist's «حساب من» MUST have «طرح من» after «دست‌ساز تأییدشده»: both plans with the current one marked and the switch behind a confirm (`PlanPicker`, F-17.R12). «سفارش‌ها و درآمد» MUST show one ruled row (`Ledger`) of the artist's own all-time figures in Toman — «فروش (تومان)» (paid, shipped and delivered lines of their works), «کارمزد (تومان)» (each line's kept commission), «اشتراک (تومان)» (F-17.R13) and «خالص پرداختی به هنرمند (تومان)» = sales − commission − subscription — the same figures the team sees (`getArtistOps`, `src/api/adminDetails.ts`; F-21.R14), then the note «مبلغ شما ماهانه به کیف پولتان واریز می‌شود و هزینه‌ی ماهانه‌ی طرح از همین مبلغ کم می‌شود.». The artist is taken from the session only.

## 5. Use cases
- **F-12.UC1 (was UC-5)** Given an artist has received their first order, When earnings become payable, Then they are asked for payout details — and not before.
- **F-12.UC2** Given an order for a ۴۸۰٬۰۰۰ Toman work by a Studio artist, When the artist opens it, Then they see the 10% commission and their net amount.
- **F-12.UC5** Given a buyer who pressed «پرداخت» at checkout, When they open «حساب من», Then «سفارش‌های من» lists that order «در انتظار پرداخت» with the work's title.
- **F-12.UC3** Given a new order, When the artist has packed it and marks «آماده‌ی ارسال», Then the order shows that status.
- **F-12.UC4** Given an artist with no works, When they open the dashboard and tap «کار تازه بگذارید» and publish, Then they come back to the dashboard with «کارتان منتشر شد.» and see the work.

## 6. Acceptance criteria
- [x] F-12.R20: story section and edit (`e2e/dashboard.spec.ts`), buyer band to `/go/sell` (`e2e/dashboard.spec.ts`), axe (`e2e/a11y.spec.ts`).
- [x] F-12.R21, UC5: the order shows «در انتظار پرداخت» and its title in «سفارش‌های من» (`e2e/checkout.spec.ts`, F-09.UC1).
- [ ] F-12.R15: `?published` dropped so the note shows once (not covered by a test; `e2e/add-work.spec.ts` only checks the note appears).
- [ ] F-12.R18: verified artist without a request row shows «تأیید شد» (not covered by a test).
- [ ] F-12.R1: dashboard sections and their order (not covered by a test).
- [x] F-12.R22: «طرح من» shows the current plan and switches after the confirm (`e2e/admin-ops.spec.ts` «an artist switches plan»).
- [ ] F-12.R22: the earnings row on the dashboard (not covered by a test; the same figures on the admin artist page are checked in `e2e/admin-ops.spec.ts`).
- [ ] F-12.R2, UC2: commission and net per order (unit on the money calculation + e2e).
- [ ] F-12.R4, UC3: status change persisted (api + e2e).
- [ ] F-12.R6, UC1: no payout prompt before earnings are payable (e2e).
- [ ] F-12.R7: payout details encrypted at rest, masked on screen (api test).
- [x] F-12.R5, R15, R16, UC4: works, empty state, «کار تازه بگذارید» from the head, success note, sign-out (`e2e/dashboard.spec.ts`).
- [ ] F-12.R9: one `indigo` primary per screen (not covered by a test); no `seal` primary is checked in `e2e/dashboard.spec.ts`.
- [x] F-12.R11: edit the story from the dashboard; buyers read it (`e2e/dashboard.spec.ts`).
- [ ] F-12.R14, R19: hidden works listed apart; all-hidden empty state (not covered by a test).
- [x] F-12.R17: user without an artist profile gets the band to `/go/sell` (`e2e/dashboard.spec.ts`), and «دیدن سبد» after opening the story step (`e2e/dashboard.spec.ts`, F-11.R19 test).
- [x] F-12.R18: request and status in the panel (`e2e/verification.spec.ts`).
- [x] axe clean on `/dashboard` (artist view) (`e2e/a11y.spec.ts`); sales and earnings parts not built.

## 7. Copy keys
`ops.plan.*`, `ops.artist.figures.*` (R22), `dashboard.*` (myWorks, myPage, storyTitle, worksSub, storySub, verifySub, orders, ordersSub, myOrders, myOrdersSub, orderLine, basket, basketSub, newWork, noWorks, allHidden, ordersLater, notArtist, toSell, hidden), `home.sections.sellTitle`, `common.cart.view`, `common.orderStatus`, `common.metaSeparator`, `artist.alerts.success`, `auth.signOut`, `about.edit`, `about.sub`, `verification.*` (F-13), `common.listSeparator`, `common.toman`. Not used by the code: `about.dashTitle` (was «معرفی شما»). New copy needed (translation-quality review): per-order commission and net labels, order statuses (Product Spec quotes «آماده‌ی ارسال»), payout-details prompt and form labels, their empty states.

## 8. References
- Product Spec §C.5, §C.6, §F.1, §F.2, UC-5 · Brand Spec §3 (glossary), §4 rule 3, §5 rule 2, §8.1 (page spacing) · Technical Spec §1.4, §2.5, §5.3, §5.4.
- Code: `src/app/dashboard/page.tsx`, `src/features/dashboard/Dashboard.tsx`, `src/features/dashboard/ForgetPublished.tsx`, `src/components/AccountHead/`, `src/components/Section/`, `src/components/SideBand/`, `src/components/OrderList/`, `src/components/ResultsGrid/`, `src/features/about/AboutPanel.tsx`, `src/features/verification/VerificationPanel.tsx`, `src/api/artists.ts` (`getArtistForUser`), `src/api/plans.ts` (`getOwnPlan`), `src/api/adminDetails.ts` (`getArtistOps`), `src/features/plan/PlanPicker.tsx`, `src/components/Ledger/`, `src/api/orders.ts` (`listMyOrders`), `src/api/verification.ts` (`getVerification`), `src/lib/plans.ts`, `src/copy/dashboard.ts`, `src/lib/money.ts`.

## 9. Open questions
- When can UC-5 happen: orders are recorded as awaiting payment (F-09.R12) but payments are not live in v1, so nothing becomes payable (Product Spec §E.4)?
- When do earnings become "payable" (on delivery, after a return window)?
- Commission rounding on amounts not divisible to a whole Toman.
- Which payout details are collected (card number, Sheba/IBAN, holder name)?
- Does the artist see the buyer's address, given shipping is Dastineh-managed (F-16)?
- Can the artist unpublish or edit a work from here? Not built yet.

## 10. Decisions and implementation notes
- (changed 2026-12-27) The dashboard shows works, hidden works, the story and verification panels, «طرح من», the user's own orders, and the artist's sales, commission, subscription and net with the wallet note (R22); the old note «… پس از فعال شدن پرداخت آنلاین …» is gone. Artists see their own sales before payments go live (owner, 2026-12-27; answers the open question). Code comment `F-12.R22` sits on the earnings row; the plan section cites F-17.R1.
- Verification status is shown here, in the verification panel (Phase 4, F-13).
- (changed 2026-12-27) «کار تازه بگذارید» (`indigo`) sits in the account head beside «دیدن صفحه‌ی من» (ghost) and «خروج» (text); the empty state carries no button. The story panel's edit link is a ghost button, the verification button an outline button, so the page keeps one primary.
- Code comments and `e2e/add-work.spec.ts` cite «F-12.R4» for the shows-once note; the requirement is F-12.R15 (R4 is «آماده‌ی ارسال»).
- Hidden works are shown by title only (no link), since their pages are not public.
- Edit and unpublish: not yet.
