# F-13 Verified badge

**Status:** partly built (badge component) · **Phase:** 4 · **Depends on:** F-11, F-16, F-18 · **Used by:** F-02, F-03, F-04, F-05, F-06, F-07, F-12

## 1. Summary
An optional way for an artist to show buyers their work is really handmade. The artist asks for verification, Dastineh's courier picks up one sample piece, the Dastineh team reviews it and sends it back. Verified artists and their works carry the «دست‌ساز تأییدشده» badge, always explainable to buyers.

## 2. Definitions
- **verification** — the optional, team-granted status that an artist's work is handmade; separate from the publishing rules.
- **sample piece** — one work the artist hands to Dastineh's courier for review; returned after review.
- **verification status** — what the artist sees: «در انتظار دریافت نمونه» → «در حال بررسی» → «تأیید شد», or a short reason it wasn't approved.
- **verified artist** — an artist whose sample was approved.
- **badge** — the seal plus «دست‌ساز تأییدشده»; **explain on** adds a disclosure with its meaning, **explain off** is the plain badge.

## 3. Users and entry points
- Artists request verification and follow its status from their dashboard (F-12).
- The Dastineh team reviews samples in the verification queue (F-18).
- Buyers see the badge on product cards (F-02, F-04, F-05), product pages (F-06) and artist pages (F-07).

## 4. Requirements
- **F-13.R1** Verification MUST be optional: any artist can publish works without it.
- **F-13.R2** An artist MUST be able to request verification; Dastineh-managed shipping (F-16) then picks up one sample piece.
- **F-13.R3** The Dastineh team reviews the sample and returns it to the artist.
- **F-13.R4** The artist MUST see the status as exactly one of: «در انتظار دریافت نمونه»، «در حال بررسی»، «تأیید شد», or a short reason it wasn't approved.
- **F-13.R5** Verification MUST be granted only by the Dastineh team (F-18), never automatically and never by publishing.
- **F-13.R6** Verified artists and all their works MUST carry the badge; unverified artists' works MUST NOT.
- **F-13.R7** The badge is the seal plus «دست‌ساز تأییدشده»; with explain on it is a disclosure button (`aria-expanded`) revealing the explanation «تیم دستینه نمونه‌ی کار این هنرمند را بررسی و دست‌ساز بودنش را تأیید کرده.»
- **F-13.R8** Inside a link (product card) the badge MUST use explain off, so no button sits inside a link.
- **F-13.R9** Status MUST NOT rely on color alone (Tech §2.5).

## 5. Use cases
- **F-13.UC1** Given an unverified artist, When they request verification, Then their status shows «در انتظار دریافت نمونه», and «در حال بررسی» once the courier has picked up the sample.
- **F-13.UC2** Given a sample under review, When the team approves it, Then the status shows «تأیید شد» and the badge appears on the artist's page and every one of their works.
- **F-13.UC3** Given a sample under review, When the team doesn't approve it, Then the artist sees a short reason and their works stay listed without the badge.
- **F-13.UC4** Given a buyer on a product page of a verified artist, When they tap the badge, Then the explanation shows.

## 6. Acceptance criteria
- [x] F-13.R6: badge only for verified artists (`ProductCard.test.tsx`).
- [x] F-13.R7: disclosure toggles and reveals the note (`ProductCard.test.tsx`).
- [x] F-13.R8: `ProductCard` renders `VerifiedBadge explain={false}`.
- [ ] F-13.R1–R5, R9, UC1–UC3: Phase 4 (needs F-12, F-16, F-18).
- [ ] F-13.UC4: badge with explain on, on F-06 and F-07.

## 7. Copy keys
`common.badge`, `common.badgeNote`, `sell.why[1]` (the reason on F-03). New copy needed (translation-quality review): request-verification action, the three status strings as keys (wording approved in Product Spec §D.1), the not-approved reason label.

## 8. References
- Product Spec §B.4, §D.1 · Brand Spec §1, §3 (glossary, verified badge), §6 (seal) · Technical Spec §6.1.
- Code: `src/components/VerifiedBadge/`, `src/components/Seal/`, `src/components/ProductCard/ProductCard.tsx`, `src/types/listing.ts` (`Artist.verified`).
- Tests: `src/components/ProductCard/ProductCard.test.tsx`.

## 9. Open questions
- Can an artist request again after a sample isn't approved, and after how long?
- Which work is the sample — artist's choice, or chosen by the team? Does one sample verify every craft the artist sells?
- Can verification be withdrawn later (e.g. after a confirmed report, F-15)?
- Who pays the sample's pickup and return shipping?
- Brand §3 says the badge is "always with its explanation", but cards show it without one (R8); confirm cards are an allowed exception.
- The badge's seal is 16px, but Brand §6 sets the seal's UI minimum at 24px.

## 10. Decisions and implementation notes (Phase 4, implementer's calls)
- The artist requests from the dashboard («درخواست تأیید»). Until F-16 exists the team arranges pickup and return offline and moves the status by hand.
- After «تأیید نشد» (with the team's reason) the artist may request again; the team can withdraw an approved badge with a reason.
- `artists.verified` follows the status in one transaction (row-locked), so badge and status never disagree.
- Cards show the plain badge (no button inside a link); the explanation is on product and artist pages.
