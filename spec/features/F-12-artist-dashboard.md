# F-12 Artist dashboard

**Status:** partly built — works, hidden works, story, verification and sign-out are built; orders, earnings and payout details wait for online payment · **Phase:** 3 (works), 4 (verification panel), 6 (story panel), after payments (orders, earnings) · **Depends on:** F-10, F-11 · **Used by:** F-13, F-16, F-17

## 1. Summary
The artist's workspace after sign-in (`/dashboard`): their works, their story as buyers read it, and their verification status, with orders and earnings to come once online payment is live. Each order will show Dastineh's 15% commission and the artist's net amount, so the fee is never a surprise. Payout details are asked for only when earnings first become payable; the payouts themselves are F-17.

## 2. Definitions
- **orders** — sales of the artist's works, each with its status and amounts (not built).
- **works** — the artist's works that buyers can see («کارهای من»).
- **hidden works** — the artist's works the Dastineh team has hidden (F-18); listed apart, by title only.
- **story panel** — «معرفی شما»: craft, city and the story as buyers see it (F-11.R14).
- **verification panel** — «دست‌ساز تأییدشده»: the artist's verification request and status (F-13).
- **earnings** — what the artist has made: per-order gross, commission and net (not built).
- **commission** — 15% of a sale, taken only when a piece sells (F-17).
- **net amount** — sale amount minus commission.
- **payout details** — where the artist is paid; asked for once, before the first payout.

## 3. Users and entry points
- Signed-in artists (F-10), after publishing a work (F-11, `/dashboard?published=<id>`) or from sign-in.
- Signed-in users without an artist profile see a pointer to «فروش در دستینه» (`/sell`).

## 4. Requirements
- **F-12.R1** The dashboard MUST show, in this order: works («کارهای من»), hidden works (when there are any), the story panel, the verification panel, and the note that orders and earnings come later; orders and earnings join once payment is live (changed 2026-12-26: the verification panel (F-13, Phase 4) and the story panel (Phase 6) were added to the three parts of Product Spec §C.5).
- **F-12.R2** Every order MUST show the commission (15%) and the artist's net amount (Product Spec §F.1). Not built.
- **F-12.R3** Amounts MUST be in Toman with Persian digits, bidi-isolated (Technical Spec §1.4).
- **F-12.R4** The artist MUST be able to mark an order «آماده‌ی ارسال»; nothing more is needed from them for shipping (Product Spec §F.2; F-16). Not built.
- **F-12.R5** Works MUST list the artist's visible works as product cards and let them add a new one with «کار تازه بگذارید» (F-11); with no works, the empty state «هنوز کاری منتشر نکرده‌اید.» carries the same action.
- **F-12.R6** Payout details MUST be requested only when earnings first become payable — never at sign-up or before (Product Spec §C.6, UC-5). Not built; nothing asks for payout details today.
- **F-12.R7** Payout details MUST be stored encrypted and never shown in full after entry (Technical Spec §5.4). Not built.
- **F-12.R8** Buyer personal data MUST be shown only where that order needs it (Technical Spec §5.3).
- **F-12.R9** Seller screens use `indigo` as the primary; never a `seal` primary (Brand Spec §5 rule 2).
- **F-12.R10** Copy MUST say «کار» (never «محصول») and «مشتری» for the artist's customers (Brand glossary).
- **F-12.R11** The dashboard MUST show the artist's story as buyers see it (craft, city, story) under «معرفی شما», with «ویرایش معرفی» to `/dashboard/about`; with no story yet it shows `about.sub` instead (Phase 6).
- **F-12.R12** Status MUST NOT rely on color alone (Technical Spec §2.5).
- **F-12.R13** No verse in the dashboard (Brand Spec §4 rule 3) (renumbered 2026-12-26: was a second R11; the story requirement took R11).
- **F-12.R14** Works the team has hidden MUST be listed apart, with «تیم دستینه این کارها را پنهان کرده است. فعلاً خریدارها آن‌ها را نمی‌بینند.», and never mixed into «کارهای من».
- **F-12.R15** After publishing, the dashboard MUST show the success alert «کارتان منتشر شد.» (F-11.R12).
- **F-12.R16** The dashboard MUST offer sign-out «خروج»; afterwards `/dashboard` sends the visitor to sign-in.
- **F-12.R17** A signed-in user without an artist profile MUST see «هنوز صفحه‌ی هنرمند ندارید. …» with a link «فروش در دستینه» to `/sell`, plus sign-out.
- **F-12.R18** The verification panel MUST follow F-13.R4 and F-13.R10: one status, and a request button only when none is open.
- **F-12.R19** When every work of the artist is hidden, the empty state says so («فعلاً هیچ کارتان دیده نمی‌شود؛ …») instead of «هنوز کاری منتشر نکرده‌اید.» (Phase 7).
- **F-12.R20** (owner's pick 2026-12-27, kit «حساب من» option الف) `/dashboard` is built from kit pieces: `AccountHead` — workshop photo (72px, 12px corners; person icon without one), name, craft · city and the verified badge, with «کار تازه بگذارید» (indigo primary), «دیدن صفحه‌ی من» (to their public page) and «خروج» — over a thin rule; then margin sections (`Section`, titles in first person, lines with «شما»): «کارهای من» («آنچه خریدارها می‌بینند.», works in three columns, hidden works listed under them), «درباره‌ی من» (the story, «ویرایش معرفی»), «دست‌ساز تأییدشده» (status or the request), «سفارش‌ها و درآمد» («به‌زودی.»). A signed-in buyer without an artist profile gets the head with «خروج», «سبد خرید» with «دیدن سبد», and the «هنرمند هستید؟» band (`SideBand`) to `/go/sell`. (changed 2026-12-27: was a centred column of tinted panels.)

## 5. Use cases
- **F-12.UC1 (was UC-5)** Given an artist has received their first order, When earnings become payable, Then they are asked for payout details — and not before.
- **F-12.UC2** Given an order for a ۴۸۰٬۰۰۰ Toman work, When the artist opens it, Then they see the 15% commission and their net amount.
- **F-12.UC3** Given a new order, When the artist has packed it and marks «آماده‌ی ارسال», Then the order shows that status.
- **F-12.UC4** Given an artist with no works, When they open the dashboard and tap «کار تازه بگذارید» and publish, Then they come back to the dashboard with «کارتان منتشر شد.» and see the work.

## 6. Acceptance criteria
- [x] F-12.R20: story section and edit (`e2e/dashboard.spec.ts`), buyer band (`e2e/dashboard.spec.ts`), axe (`e2e/a11y.spec.ts`).
- [ ] F-12.R1: dashboard sections and their order (e2e).
- [ ] F-12.R2, UC2: commission and net per order (unit on the money calculation + e2e).
- [ ] F-12.R4, UC3: status change persisted (api + e2e).
- [ ] F-12.R6, UC1: no payout prompt before earnings are payable (e2e).
- [ ] F-12.R7: payout details encrypted at rest, masked on screen (api test).
- [x] F-12.R5, R15, R16, UC4: works, empty state, add one, success note, sign-out (`e2e/dashboard.spec.ts`).
- [ ] F-12.R9: one `indigo` primary per screen (e2e). No `seal` primary is checked in `e2e/dashboard.spec.ts`.
- [x] F-12.R11: edit the story from the dashboard; buyers read it (`e2e/dashboard.spec.ts`).
- [ ] F-12.R14: hidden works listed apart (e2e).
- [x] F-12.R17: user without an artist profile is pointed to `/sell` (`e2e/dashboard.spec.ts`).
- [x] F-12.R18: request and status in the panel (`e2e/verification.spec.ts`).
- [x] axe clean on `/dashboard` (`e2e/a11y.spec.ts`); orders and earnings parts not built.

## 7. Copy keys
`dashboard.*` (myWorks, newWork, noWorks, ordersLater, notArtist, toSell, hidden), `artist.alerts.success`, `auth.signOut`, `about.dashTitle`, `about.edit`, `about.sub`, `verification.*` (F-13), `common.listSeparator`, `common.toman`. New copy needed (translation-quality review): orders and earnings section titles, commission and net labels, order statuses (Product Spec quotes «آماده‌ی ارسال»), payout-details prompt and form labels, their empty states.

## 8. References
- Product Spec §C.5, §C.6, §F.1, §F.2, UC-5 · Brand Spec §3 (glossary), §4 rule 3, §5 rule 2, §8.1 (page spacing) · Technical Spec §1.4, §2.5, §5.3, §5.4.
- Code: `src/app/dashboard/page.tsx`, `src/features/dashboard/Dashboard.tsx`, `src/features/about/AboutPanel.tsx`, `src/features/verification/VerificationPanel.tsx`, `src/api/artists.ts` (`getArtistForUser`), `src/copy/dashboard.ts`, `src/lib/money.ts`.

## 9. Open questions
- When can UC-5 happen: payments are not live in v1 and no order is created (Product Spec §E.4, F-09.R3)?
- When do earnings become "payable" (on delivery, after a return window)?
- Commission rounding on amounts not divisible to a whole Toman.
- Which payout details are collected (card number, Sheba/IBAN, holder name)?
- Does the artist see the buyer's address, given shipping is Dastineh-managed (F-16)?
- Can the artist unpublish or edit a work from here? Not built yet.

## 10. Decisions and implementation notes
- Until payments go live the dashboard shows works, hidden works, the story and verification panels, and the note «سفارش‌ها و درآمدتان پس از فعال شدن پرداخت آنلاین همین‌جا نشان داده می‌شود.» (Phase 3, extended in Phases 4 and 6).
- Verification status is shown here, in the verification panel (Phase 4, F-13).
- «کار تازه بگذارید» (`indigo`) sits in the works heading when there are works, otherwise in the empty state. The story panel's edit link is a ghost button, the verification button an outline button, so the page keeps one primary.
- Hidden works are shown by title only (no link), since their pages are not public.
- Edit and unpublish: not yet.
