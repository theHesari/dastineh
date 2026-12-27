# F-13 Verified badge

**Status:** partly built — badge, request, status and team review are built; sample pickup and return by Dastineh-managed shipping (F-16) is not, so the team arranges it offline · **Phase:** 4 · **Depends on:** F-11, F-16, F-18 · **Used by:** F-02, F-03, F-04, F-05, F-06, F-07, F-12

## 1. Summary
An optional way for an artist to show buyers their work is really handmade. The artist asks for verification from the dashboard, Dastineh's courier picks up one sample piece, the Dastineh team reviews it and sends it back. Verified artists and their works carry the «دست‌ساز تأییدشده» badge, always explainable to buyers on product and artist pages.

## 2. Definitions
- **verification** — the optional, team-granted status that an artist's work is handmade; separate from the publishing rules. One row per artist (`verifications`).
- **sample piece** — one work the artist hands to Dastineh's courier for review; returned after review.
- **verification status** — what the artist sees: «در انتظار دریافت نمونه» → «در حال بررسی» → «تأیید شد», or «تأیید نشد» with the team's short reason.
- **verified artist** — an artist whose sample was approved (`artists.verified`).
- **badge** — `VerifiedBadge`: the rosette-tick icon (`Icon name="verified"`, `seal` red) — never the Dastineh seal. Mode **inline**: the icon alone (18px) right after the maker's name on cards, `role="img"` named «دست‌ساز تأییدشده». Mode **explain** (default): icon and words on a white chip, a disclosure button revealing what it means — on product and artist pages and in the artist's own account head (F-12).

## 3. Users and entry points
- Artists request verification and follow its status in the verification panel on their dashboard (F-12).
- The Dastineh team reviews samples in the verification queue `/admin/verifications` on the admin app (F-18, F-21).
- Buyers see the badge on product cards (F-02, F-04, F-05), product pages (F-06) and artist pages (F-07); the artist sees it in their «حساب من» head (F-12).

## 4. Requirements
- **F-13.R1** Verification MUST be optional: any artist can publish works without it.
- **F-13.R2** An artist MUST be able to request verification («درخواست تأیید»); Dastineh-managed shipping (F-16) then picks up one sample piece. Until F-16 exists the team arranges pickup offline and records it («ثبت دریافت نمونه»).
- **F-13.R3** The Dastineh team reviews the sample and returns it to the artist.
- **F-13.R4** The artist MUST see the status as exactly one of: «در انتظار دریافت نمونه»، «در حال بررسی»، «تأیید شد»، «تأیید نشد»; a decline shows the team's reason as «تیم دستینه: …» (changed 2026-12-26: a decline is a fourth named status with its reason, instead of a reason alone).
- **F-13.R5** Verification MUST be granted only by the Dastineh team (F-18), never automatically and never by publishing.
- **F-13.R6** Verified artists and all their works MUST carry the badge; unverified artists' works MUST NOT.
- **F-13.R7** On product and artist pages the badge (mode explain) is the rosette-tick icon plus «دست‌ساز تأییدشده», a disclosure button (`aria-expanded`, ≥ 44px tall) revealing the explanation «تیم دستینه نمونه‌ی کار این هنرمند را بررسی و دست‌ساز بودنش را تأیید کرده.» (changed 2026-12-27: rosette-tick icon, not the seal)
- **F-13.R8** Inside a link (product card) the badge MUST use mode inline — the icon alone after the maker's name, named for screen readers — so no button sits inside a link. (changed 2026-12-27: mode inline replaces explain off)
- **F-13.R9** Status MUST NOT rely on color alone: each status has an icon and words (Tech §2.5).
- **F-13.R10** The request button MUST show only when there is no request or the last one was declined («درخواست دوباره»); asking again while a request is open changes nothing. Before any request the panel explains the offer: «اگر بخواهید، پیک دستینه نمونه‌ای از کارتان را می‌برد و بعد از بررسی تیم دستینه به شما برمی‌گرداند.»
- **F-13.R11** The team MAY withdraw an approved badge; withdrawing is a decline and needs a reason the artist sees. A decline always needs a reason (≤ 200 characters).
- **F-13.R12** The badge (`artists.verified`) MUST follow the status in the same transaction, so badge and status never disagree; a team decision made from a stale screen changes nothing.
- **F-13.R13** The request button is a secondary (outline) action, never a dashboard primary (F-12.R9).
- **F-13.R14** (owner, 2026-12-27) The badge is a simple rosette-with-a-tick icon in `seal` red — never the Dastineh seal, which would read as the artist's own mark. Cards: the icon alone (18px) right after the maker's name, named «دست‌ساز تأییدشده» for screen readers (`role="img"`), nothing on the photo. Product and artist pages: the icon and the words on a white chip with a `sand` border, with the explanation. (changed 2026-12-27: was the seal on a white circle over the photo.)

## 5. Use cases
- **F-13.UC1** Given an unverified artist, When they request verification, Then their status shows «در انتظار دریافت نمونه», and «در حال بررسی» once the team records the sample as received.
- **F-13.UC2** Given a sample under review, When the team approves it, Then the status shows «تأیید شد» and the badge appears on the artist's page and every one of their works.
- **F-13.UC3** Given a sample under review, When the team doesn't approve it, Then the artist sees «تأیید نشد» with a short reason, can request again, and their works stay listed without the badge.
- **F-13.UC4** Given a buyer on a product page or artist page of a verified artist, When they tap the badge, Then the explanation shows.

## 6. Acceptance criteria
- [x] F-13.R14: cards show the icon after the name, named for screen readers, not the seal, no text (`ProductCard.test.tsx`, `e2e/layout.spec.ts`).
- [x] F-13.R1: an artist with no verification publishes a work (`e2e/add-work.spec.ts`).
- [x] F-13.R2, R4, R10, UC1 (requested), UC3 (reason, request again): `e2e/verification.spec.ts`; one open request, again after a decline (`src/api/verification.test.ts`).
- [x] F-13.R5, R11, R12: only approval grants the badge; decline and withdrawal remove it; stale and parallel decisions stay consistent (`src/api/verification.test.ts`); team-only queue (`e2e/team.spec.ts`).
- [x] F-13.UC2 (status and `artists.verified`): requested → reviewing → declined → approved by the team (`e2e/team.spec.ts`).
- [x] F-13.R6: badge only for verified artists (`ProductCard.test.tsx`, `e2e/artist.spec.ts`).
- [x] F-13.R7: disclosure toggles and reveals the note (`ProductCard.test.tsx`, «reveals what the badge means»).
- [ ] F-13.R8: no button inside a card link (not covered by a test). `ProductCard` renders `VerifiedBadge mode="inline"` (a `role="img"` span); `ProductCard.test.tsx` and `e2e/layout.spec.ts` check the icon is there, not that no button is.
- [x] F-13.UC4: badge explanation on F-06 (`e2e/work.spec.ts`) and F-07 (`e2e/artist.spec.ts`).
- [ ] F-13.R3: sample returned (needs F-16).
- [ ] F-13.R9: icon plus words for each status (not covered by a test).
- [ ] F-13.R13: request button is not a primary (not covered by a test).

## 7. Copy keys
`common.badge`, `common.badgeNote`, `sell.why[1]` (the reason on F-03), `verification.*` (title, intro, request, again, reasonBy, status.requested, status.reviewing, status.approved, status.declined), team queue labels in `team.verify.*` (F-18).

## 8. References
- Product Spec §B.4, §D.1 · Brand Spec §1, §3 (glossary, verified badge), §6 (seal) · Technical Spec §6.1.
- Code: `src/api/verification.ts`, `src/features/verification/` (`VerificationPanel`, `actions.ts`), `src/app/admin/verifications/page.tsx`, `src/features/team/VerificationTable.tsx`, `src/features/team/actions.ts` (`decideVerification`), `src/components/VerifiedBadge/` (modes inline / explain), `src/components/Icon/` (`verified`), `src/components/ProductCard/ProductCard.tsx`, `src/features/dashboard/Dashboard.tsx` (badge in the account head), `src/components/WorkDetail/WorkDetail.tsx`, `src/components/ArtistProfile/ArtistProfile.tsx`, `src/types/listing.ts` (`Artist.verified`), `src/copy/verification.ts`.
- Migration: `db/migrations/003_team.sql` (`verifications`).
- Tests: `src/api/verification.test.ts`, `src/components/ProductCard/ProductCard.test.tsx`, `e2e/verification.spec.ts`, `e2e/team.spec.ts`, `e2e/admin.spec.ts` (verified artists listed), `e2e/artist.spec.ts`, `e2e/work.spec.ts`, `e2e/layout.spec.ts`.

## 9. Open questions
- Which work is the sample — artist's choice, or chosen by the team? Does one sample verify every craft the artist sells?
- Should a confirmed report (F-15) lead to withdrawal, or is that always the team's call case by case?
- Who pays the sample's pickup and return shipping?
- (resolved 2026-12-27) The seal-size question no longer applies: the badge is the rosette-tick icon, not the seal.

## 10. Decisions and implementation notes (Phase 4)
- The artist requests from the dashboard («درخواست تأیید»). Until F-16 exists the team arranges pickup and return offline and moves the status by hand.
- After «تأیید نشد» (with the team's reason) the artist may request again straight away, with no waiting period; the team can withdraw an approved badge with a reason.
- `artists.verified` follows the status in one transaction (row-locked), so badge and status never disagree.
- Cards show the icon alone after the maker's name (mode inline, no button inside a link, nothing on the photo); the explanation is on product and artist pages (mode explain). This is the accepted exception to Brand §3's "always with its explanation".
- The verification queue lists verified artists with no request row as approved, so they can be withdrawn (F-21.R9); their dashboard shows «تأیید شد» (F-12.R18).
