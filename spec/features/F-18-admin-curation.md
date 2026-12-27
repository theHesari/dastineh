# F-18 Admin and curation

**Status:** built (Phase 4) · **Phase:** 4 · **Depends on:** F-10 · **Used by:** F-02, F-13, F-15, F-19

## 1. Summary
(changed 2026-12-27: the team screens moved from `/team/*` on the public site to `/admin/*` in the admin app, F-21; `/team/wishes` is now `/admin/messages`.)
The team area `/team/*` that the Dastineh team uses to keep the catalog handmade-only and the platform trustworthy: the verification queue, the report queue, and occasions with featured works. The screens are Persian RTL like the rest of the site, show sortable tables (TanStack Table), carry no `seal` or `indigo` primary, and whatever users see of the team's work is signed «تیم دستینه». Anyone outside the team gets the not-found page.

## 2. Definitions
- **Dastineh team** — users with the `team` role (`users.role`), granted with `npm run team:add -- <phone>`; called «تیم دستینه» in user-facing copy, never «ادمین».
- **team area** — `/team` (nav), `/team/verifications`, `/team/reports`, `/team/occasions`.
- **verification queue** — artists who requested a sample review (F-13), with status, reason and last change.
- **report queue** — open listing reports grouped by work, with every reason and the count (F-15).
- **hidden work** — a work the team took down (`works.hidden_at`); not public anywhere, reversible.
- **occasion** — a seasonal collection (یلدا، نوروز، هدیه) the team can rename, reorder and switch on or off (F-19).
- **featured work** — a work the team picked (`works.featured_at`, «کارهای پیشنهادی»); featured works lead the `/shop` strip «تازه از کارگاه‌ها» (F-02).

## 3. Users and entry points
- The Dastineh team only: sign in as usual (F-10), then `/team`. The team nav links «درخواست‌های تأیید», «گزارش‌ها», «مناسبت‌ها و پیشنهادها».

## 4. Requirements
- **F-18.R1** Admin and curator screens MUST use `ink` as their neutral primary (Brand §5 rule 6); no `seal` or `indigo` primary. Built: every team action is a text-style button, so no screen has a primary at all.
- **F-18.R2** The verification queue MUST let the team move an artist through «در انتظار دریافت نمونه» → «در حال بررسی» («ثبت دریافت نمونه») → «تأیید شد» («تأیید»), or decline with a short reason («عدم تأیید», required, at most 200 characters) shown to the artist (F-13.R4). Approval is also offered straight from «در انتظار دریافت نمونه».
- **F-18.R3** Verification is granted only here (Tech §6.1); only approval sets the badge.
- **F-18.R4** The report queue MUST show each reported work with its maker, every reason given, the report count and the latest date (Tech §6.2). The team can close the reports («بستن گزارش», work stays public) or hide the work («پنهان کردن کار», which also closes its reports).
- **F-18.R5** The team MUST be able to edit the occasions, which are seasonal (Product §A.2.2): rename (at most 40 characters; an empty name is ignored), move up or down, and switch on or off. Occasions are never deleted.
- **F-18.R6** The team MUST be able to choose a small curated selection of works with makers' names visible (Product §A.2.3): «افزودن به پیشنهادها» / «حذف از پیشنهادها»; featured works lead the `/shop` strip, most recently featured first.
- **F-18.R7** Curated selections MUST NOT be paid placement (Principle 3, Tech §6.3); only the team can set them.
- **F-18.R8** User-facing copy produced by these screens (e.g. a not-approved reason) MUST speak as «تیم دستینه» (`verification.reasonBy`: «تیم دستینه: …»).
- **F-18.R9** Team screens MUST be reachable only by the Dastineh team; to everyone else every `/team/*` URL answers exactly like a missing page (404, the not-found page, no team copy in the HTML). Every team action checks the role again on the server.
- **F-18.R10** Each screen has one goal (Principle 1).
- **F-18.R11** The team MUST be able to withdraw an approval («لغو تأیید», with a reason); the badge is removed. After a decline the artist may request again (F-13).
- **F-18.R12** A decision made from a stale screen (the status changed since it was shown) MUST change nothing; parallel decisions leave artist and verification consistent.
- **F-18.R13** A hidden work MUST disappear from every public read (search, browse, occasion pages, artist page, `/shop` strip; its work page shows not-found) and be listed under «کارهای پنهان» with «نمایش دوباره» to restore it. Its artist still sees it on the dashboard, marked hidden (F-12, `dashboard.hidden`).
- **F-18.R14** A switched-off occasion MUST vanish from buyer screens (chips, filters, its occasion page shows not-found) but stay available to artists when tagging a work.
- **F-18.R15** Queues and lists are sortable tables (TanStack Table v9, `src/components/DataTable`), with `aria-sort` on the sorted column; dates in the Solar Hijri calendar with Persian digits.
- **F-18.R16** Team actions MUST NOT reload the page, and team screens MUST pass axe with no violations.
- **F-18.R17** `/team/wishes` «درخواست‌ها و سؤال‌ها»: buyers' requests (F-02.R13) and artists' questions (F-03.R14), newest first, with their kind, the mobile number when given, and the date; «انجام شد» closes one. Linked from the team nav.

## 5. Use cases
- **F-18.UC1** Given a sample under review, When a team member approves it, Then the artist's status shows «تأیید شد» and the badge appears (F-13.UC2).
- **F-18.UC2** Given an open report, When a team member opens the report queue, Then they see the listing and the reporter's reason.
- **F-18.UC3** Given a team member edits the occasions for the season, When a buyer opens `/shop`, Then the occasion shortcuts show the edited occasions.
- **F-18.UC4** Given a reported work that isn't handmade, When the team hides it, Then it is gone from search and its page, and «نمایش دوباره» brings it back.

## 6. Acceptance criteria
- [x] F-18.R17: the team sees a request and closes it (`e2e/team-wishes.spec.ts`, `src/api/wishes.test.ts`).
- [x] F-18.R1: no `seal`/`indigo` primary on the verification screen (`e2e/team.spec.ts`).
- [x] F-18.R2–R3, UC1: requested → reviewing → declined with reason → approved, badge set (`e2e/team.spec.ts`, `src/api/verification.test.ts`).
- [x] F-18.R4, UC2: report queue lists reason and listing; dismiss and hide (`e2e/team-reports.spec.ts`, `src/api/teamReports.test.ts`).
- [x] F-18.R5–R6, UC3: rename, switch off, feature; change shows on `/shop` (`e2e/team-curation.spec.ts`, `src/api/curation.test.ts`).
- [x] F-18.R9: non-team users and signed-out visitors get the not-found page, status 404 (`e2e/team.spec.ts`, `src/api/team.test.ts`).
- [x] F-18.R11–R12: withdraw, request again, stale and parallel decisions (`src/api/verification.test.ts`).
- [x] F-18.R13, UC4: hidden everywhere, still on the artist's dashboard, shown again (`e2e/team-reports.spec.ts`, `src/api/team.test.ts`).
- [x] F-18.R14: inactive occasions not listed; still taggable (`src/api/team.test.ts`, `src/api/curation.test.ts`).
- [x] F-18.R15: verification table sorts by artist (`e2e/team.spec.ts`).
- [x] F-18.R16: no reload on team actions (`e2e/no-reload.spec.ts`); axe clean on all four team screens (`e2e/a11y.spec.ts`).
- [ ] F-18.R8: the artist sees the reason prefixed «تیم دستینه:» (no test asserts the prefix).

## 7. Copy keys
`team.*` (`title`, `nav.*`, `columns.*`, `sort`, `verify.*`, `reports.*`, `curation.*`, `empty`), `verification.status.*`, `verification.reasonBy`, `dashboard.hidden`.

## 8. References
- Product Spec "For whom", §A.2.2–A.2.3, §D.1, §D.3, Principles 1–3 · Brand Spec §3 (glossary), §5 rule 6, §8.1 (page spacing), §12 (prototypes) · Technical Spec §5.3, §6 · Plan "Later phases", Phase 4.
- Code: `src/app/team/`, `src/features/team/`, `src/api/team.ts`, `src/api/verification.ts`, `src/api/teamReports.ts`, `src/api/curation.ts`, `src/components/DataTable/`, `scripts/team-add.mts`, `db/migrations/003_team.sql`.
- Tests: `e2e/team.spec.ts`, `e2e/team-reports.spec.ts`, `e2e/team-curation.spec.ts`, `src/api/team.test.ts`, `src/api/verification.test.ts`, `src/api/teamReports.test.ts`, `src/api/curation.test.ts`.

## 9. Open questions
- Should a report also allow contacting the artist or withdrawing verification from the report itself?
- Is an audit log of team decisions needed (today only verification keeps `updated_by`)?
- Should the number of featured works be capped ("small selection")? Nothing limits it today.

## 10. Decisions and implementation notes (Phase 4)
- Sign-in and roles: one role, `team`, granted with `npm run team:add -- <phone>` (the person signs in once first). `/team/*` shows not-found to everyone else (`requireTeam`).
- Report actions: dismiss, or hide the work (closes its reports; reversible). Hidden works vanish from every public read; a work is "published" unless hidden.
- Occasions: rename, reorder, on/off — never delete; the team cannot add a new occasion from the screen. Featured works lead the `/shop` strip, then the newest; there is no way to pay for it. This answers F-02's question on «تازه از کارگاه‌ها».
- Team screens are Persian RTL with the site header, like every other page.
- No `ink` primary button was added: all team actions are text-style, so R1 holds with no primary at all.
- No audit log yet (who did what is kept only for verification: `updated_by`).
