# F-15 Report a listing

**Status:** built · **Phase:** 2 (team queue in Phase 4, F-18) · **Depends on:** F-06 · **Used by:** F-18

## 1. Summary
Anyone who suspects a work isn't handmade can report it from the product page in one step, with a reason. No sign-in is needed. The report goes to a queue for the Dastineh team (F-18). It keeps the catalog handmade-only without making buyers do any work.

## 2. Definitions
- **report** — a user's flag on one listing, with the reporter's reason; stored with the work, the reason, an anonymous reporter id and the time (`reports`).
- **reason** — one choice from a fixed list of three: «کار کارخانه‌ای است، نه دست‌ساز» (`factory`)، «از جای دیگری خریده شده و دوباره فروخته می‌شود» (`resold`)، «عکس یا توضیحش گمراه‌کننده است» (`misleading`).
- **report queue** — the list of open reports reviewed by the Dastineh team (F-18, `/admin/reports` on the admin app, F-21).
- **report link** — «این کار دست‌ساز نیست؟ گزارش بدهید».
- **reporter id** — a random id in the httpOnly cookie `dastineh_rid` (one year); not linked to an account.

## 3. Users and entry points
- Anyone, signed in or not (Product §D.3; UC-6 names buyers), from the report link on the product page (F-06).
- The Dastineh team, from the report queue `/admin/reports` (F-18); hiding a work from the admin «کارها» list also closes its open reports (F-21.R9).

## 4. Requirements
- **F-15.R1** A listing's product page MUST offer the report link «این کار دست‌ساز نیست؟ گزارش بدهید».
- **F-15.R2** Reporting MUST take one step: the link opens a form under it with the question «چه چیزی درست نیست؟»; choose a reason and send («فرستادن گزارش»).
- **F-15.R3** Every report MUST be queued for team review with the reporter's reason (Tech §6.2).
- **F-15.R4** The report link is a quiet secondary action (underlined `stone` text) and the send button an outline button; neither may compete with «افزودن به سبد», the page's one primary (Brand §5 rule 1).
- **F-15.R5** The reason choice MUST be keyboard reachable with targets ≥ 44×44px (Tech §2.3–2.4).
- **F-15.R6** The reporter's identity, if known, MUST be visible only to the Dastineh team (Tech §5.3). Reports store only the anonymous reporter id, never an account.
- **F-15.R7** One report per person per work: a second report of the same work from the same reporter id is ignored and still shown as sent.
- **F-15.R8** After sending, the form MUST be replaced by «گزارش شما رسید. تیم دستینه آن را بررسی می‌کند.» (`role="status"`). A missing or unknown reason, or an unknown work, stores nothing and shows «گزارش فرستاده نشد. اگر دلیلی انتخاب نکرده‌اید، یکی را انتخاب کنید و دوباره بفرستید.» (`role="alert"`).
- **F-15.R9** A reported work MUST stay public until the team decides (dismiss or hide, F-18).
- **F-15.R10** A work the team has hidden takes no new reports (Phase 7). Test: `reports.test.ts`.

## 5. Use cases
- **F-15.UC1** (was UC-6) Given a buyer suspects an item is mass-produced, When they tap «این کار دست‌ساز نیست؟ گزارش بدهید», Then they choose a reason in one step and the listing is queued for team review.
- **F-15.UC2** Given a buyer who already reported a work, When they send again (or double-tap «فرستادن گزارش»), Then only one report is stored.

## 6. Acceptance criteria
- [x] F-15.R1: the report link is on the product page (`e2e/report.spec.ts` opens it); [ ] R4 text style (not covered by a test). One primary on the product page is checked in `e2e/work.spec.ts`.
- [x] F-15.R2, R7, R8 (sent), UC1, UC2: one reason, sent once, confirmation shown (`e2e/report.spec.ts`).
- [x] F-15.R3, R7: one stored report per work and reporter; unknown works and reasons refused; the three reasons (`src/api/reports.test.ts`).
- [ ] F-15.R5: axe clean with the report form open, and keyboard-only report (not covered by a test).
- [ ] F-15.R8 (failed message) (not covered by a test).
- [ ] F-15.R9: the work stays public while reported and after a dismissal (not covered by a test — `e2e/team-reports.spec.ts` checks hiding takes it off the site and «بستن گزارش» clears the row, not that the work is still public).
- [x] F-15.R10: a hidden work takes no new reports (`src/api/reports.test.ts`).

## 7. Copy keys
`report.link`, `report.legend`, `report.reasons.factory`, `report.reasons.resold`, `report.reasons.misleading`, `report.send`, `report.sent`, `report.failed` (`src/copy/report.ts`).

## 8. References
- Product Spec §D.3, UC-6, Principle 2 · Brand Spec §3 (report link) · Technical Spec §5.3, §6.2 · Plan "Later phases", Phase 2.
- Code: `src/features/report/ReportListing.tsx`, `src/features/report/actions.ts`, `src/api/reports.ts`, `src/app/works/[id]/page.tsx`, `src/copy/report.ts`; queue in `src/api/teamReports.ts`, `src/app/admin/reports/page.tsx`, `src/features/team/ReportTables.tsx` (F-18); open-report count on the admin overview (F-21.R4).
- Migrations: `db/migrations/001_catalog.sql` (`reports`), `db/migrations/003_team.sql` (`resolved_at`, `resolution`).

## 9. Open questions
- Is one report per cookie enough to limit abuse, given anyone can clear cookies?
- Should the reporter ever be told the outcome? Nothing tells them today.

## 10. Decisions and implementation notes (Phase 2)
- Reasons: factory, resold, misleading (copy in `src/copy/report.ts`).
- Guests can report; no sign-in. The reporter is anonymous: an httpOnly cookie id dedupes one report per person per work.
- The listing stays public while a report is open; the team dismisses the reports or hides the work, and can show it again (F-18).
- The reporter is not told the outcome.
- The link is on the product page only (F-06), not on cards or the artist page.
