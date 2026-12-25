# F-18 Admin and curation

**Status:** planned · **Phase:** 4 · **Depends on:** F-10 · **Used by:** F-02, F-13, F-15, F-19

## 1. Summary
The screens the Dastineh team uses to keep the catalog handmade-only and the platform trustworthy: the verification queue, the report queue, occasion editing and curated selections. They are internal, use `ink` as the primary color, and whatever users see of the team's work is signed «تیم دستینه».

## 2. Definitions
- **Dastineh team** — curators and admins; called «تیم دستینه» in user-facing copy, never «ادمین».
- **verification queue** — artists waiting for a sample review (F-13).
- **report queue** — open listing reports with their reasons (F-15).
- **occasion** — a seasonal collection (یلدا، نوروز، هدیه) the team can edit (F-19).
- **curated selection** — a small set of works chosen by the team, e.g. on the buyer landing (F-02).

## 3. Users and entry points
- The Dastineh team only, from admin screens (route and sign-in to be decided).

## 4. Requirements
- **F-18.R1** Admin and curator screens MUST use `ink` as their neutral primary (Brand §5 rule 6); no `seal` or `indigo` primary.
- **F-18.R2** The verification queue MUST let the team move an artist through «در انتظار دریافت نمونه» → «در حال بررسی» → «تأیید شد», or record a short reason it wasn't approved (F-13.R4).
- **F-18.R3** Verification is granted only here (Tech §6.1).
- **F-18.R4** The report queue MUST show each report with its listing and the reporter's reason (Tech §6.2).
- **F-18.R5** The team MUST be able to edit the occasions, which are seasonal (Product §A.2.2).
- **F-18.R6** The team MUST be able to choose a small curated selection of works with makers' names visible (Product §A.2.3).
- **F-18.R7** Curated selections MUST NOT be paid placement (Principle 3, Tech §6.3).
- **F-18.R8** User-facing copy produced by these screens (e.g. a not-approved reason) MUST speak as «تیم دستینه».
- **F-18.R9** Admin screens MUST be reachable only by the Dastineh team.
- **F-18.R10** Each screen has one goal and one primary action (Principle 1).

## 5. Use cases
- **F-18.UC1** Given a sample under review, When a team member approves it, Then the artist's status shows «تأیید شد» and the badge appears (F-13.UC2).
- **F-18.UC2** Given an open report, When a team member opens the report queue, Then they see the listing and the reporter's reason.
- **F-18.UC3** Given a team member edits the occasions for the season, When a buyer opens `/shop`, Then the occasion shortcuts show the edited occasions.

## 6. Acceptance criteria
- [ ] F-18.R1: one `ink` primary, no `seal`/`indigo` primary per admin screen (e2e).
- [ ] F-18.R2–R3, UC1: status flow e2e.
- [ ] F-18.R4, UC2: report queue lists reason and listing (e2e).
- [ ] F-18.R5, UC3: occasion change shows on `/shop` (e2e).
- [ ] F-18.R9: non-team users get no access (api test).

## 7. Copy keys
None yet. New copy needed (translation-quality review): all admin screen labels and actions, and any user-facing message sent as «تیم دستینه».

## 8. References
- Product Spec "For whom", §A.2.2–A.2.3, §D.1, §D.3, Principles 1–3 · Brand Spec §3 (glossary), §5 rule 6 · Technical Spec §5.3, §6 · Plan "Later phases", Phase 4.

## 9. Open questions
- How does the team sign in, and are there separate curator and admin roles?
- What actions can the team take on a report (dismiss, hide the listing, contact the artist, withdraw verification)?
- Is the strip «تازه از کارگاه‌ها» newest-published or curated (F-02 open question)?
- Are admin screens Persian RTL like the rest of the site (assumed yes, not stated)?
- Can the team add and remove occasions, or only edit the existing three? Is there an audit log of team decisions?

## 10. Decisions and implementation notes (Phase 4, implementer's calls)
- One role, `team`, granted with `npm run team:add -- <phone>` (the person signs in once first). `/team/*` shows not-found to everyone else.
- Queues on TanStack Table v9 (sortable). Reports: dismiss, or hide the work (closes its reports; reversible). Hidden works vanish from every public read; a work is "published" unless hidden.
- Occasions: rename, reorder, on/off — never delete. Featured works lead the `/shop` strip; there is no way to pay for it.
- No audit log yet (who did what is kept only for verification: `updated_by`).
