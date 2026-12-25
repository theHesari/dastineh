# F-15 Report a listing

**Status:** planned · **Phase:** 2 · **Depends on:** F-06 · **Used by:** F-18

## 1. Summary
Anyone who suspects a work isn't handmade can report it in one step, with a reason. The report goes to a queue for the Dastineh team. It keeps the catalog handmade-only without making buyers do any work.

## 2. Definitions
- **report** — a user's flag on one listing, with the reporter's reason.
- **reason** — one choice from a fixed list (list to be decided).
- **report queue** — the list of open reports reviewed by the Dastineh team (F-18).
- **report link** — «این کار دست‌ساز نیست؟ گزارش بدهید».

## 3. Users and entry points
- Users (Product §D.3; UC-6 names buyers), from the report link on a listing.
- The Dastineh team, from the report queue (F-18).

## 4. Requirements
- **F-15.R1** A listing MUST offer the report link «این کار دست‌ساز نیست؟ گزارش بدهید».
- **F-15.R2** Reporting MUST take one step: choose a reason and send.
- **F-15.R3** Every report MUST be queued for team review with the reporter's reason (Tech §6.2).
- **F-15.R4** The report link is a quiet secondary action (text style); it MUST NOT compete with «افزودن به سبد», the page's one primary (Brand §5 rule 1).
- **F-15.R5** The reason choice MUST be keyboard reachable with targets ≥ 44×44px (Tech §2.3–2.4).
- **F-15.R6** The reporter's identity, if known, MUST be visible only to the Dastineh team (Tech §5.3).

## 5. Use cases
- **F-15.UC1** (was UC-6) Given a buyer suspects an item is mass-produced, When they tap «این کار دست‌ساز نیست؟ گزارش بدهید», Then they choose a reason in one step and the listing is queued for team review.

## 6. Acceptance criteria
- [ ] F-15.R1, R4: report link present on the product page, text style, one primary on the page (e2e).
- [ ] F-15.R2, UC1: report sent after one reason choice (e2e).
- [ ] F-15.R3: a report row with listing, reason and time is stored (api test).
- [ ] F-15.R5: axe clean and keyboard-only report (e2e).

## 7. Copy keys
New copy needed (translation-quality review): report link key (wording approved in Brand Spec §3), the reason list, send action, confirmation message.

## 8. References
- Product Spec §D.3, UC-6, Principle 2 · Brand Spec §3 (report link) · Technical Spec §5.3, §6.2 · Plan "Later phases", Phase 2.

## 9. Open questions
- Which reasons are offered?
- Must the reporter be signed in (F-10), or can guests report? If guests can, how is abuse limited?
- Is the listing hidden while a report is open, or does it stay until the team decides?
- Is the reporter told the outcome?
- Is the link on the product page only (F-06), or also on cards and the artist page?

## 10. Implementation notes (Phase 2)
- Reporter is anonymous: an httpOnly cookie id dedupes one report per person per work. Reasons: factory, resold, misleading (copy in `src/copy/report.ts`). The admin queue is F-18.
