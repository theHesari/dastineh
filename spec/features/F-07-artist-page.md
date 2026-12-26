# F-07 Artist page

**Status:** partly built (artist card with signature fallback only) · **Phase:** 2 · **Depends on:** F-06, F-11, F-13 · **Used by:** F-06

## 1. Summary
The public page of one artist: who they are, where they work, their craft, their signature, and their works. It carries the brand's single idea — every piece is signed by the person who made it — and lets buyers see the maker behind a work.

## 2. Definitions
- **profile** — display name, photo, short bio, city and craft (Product Spec §C.3).
- **signature** — the artist's drawn or uploaded signature; when absent, their name is shown in its place.
- **works** — the artist's published works, as product cards.

## 3. Users and entry points
- Buyers, from the maker block on a product page (F-06) or a direct link.

## 4. Requirements
- **F-07.R1** The page MUST show the artist's display name, photo, short bio, city and craft.
- **F-07.R2** The page MUST show the artist's signature; when they have none, their name MUST be shown in its place.
- **F-07.R3** The page MUST list the artist's published works as product cards (photo, title, price in Toman, badge when verified), each linking to `/works/[id]` (F-06).
- **F-07.R4** Unpublished works MUST NOT be listed (Technical Spec §6.1).
- **F-07.R5** When the artist is verified, the page MUST show «دست‌ساز تأییدشده» with its explanation (F-13; Brand glossary).
- **F-07.R6** Optional profile fields the artist left empty MUST be omitted, not shown blank (Product Spec §C.2: "asked later, when needed").
- **F-07.R7** The artist's phone and payout details MUST NOT appear (Technical Spec §5.3).
- **F-07.R8** Names, craft and city MUST be bidi-isolated so mixed-direction text doesn't reorder the line.
- **F-07.R9** The works grid follows Brand Spec §8: 2 columns on phones, 3–4 on desktop.
- **F-07.R10** The page SHOULD be server-rendered (Technical Spec §7).
- **F-07.R11** The artist's story (F-11.R14) MUST appear under its own heading «درباره‌ی {name}», between the head and the works, with its paragraphs kept (owner request, 2026-12-26). The photo slot shows a workshop or hands photo when there is one; sample artists never use a stranger's face.

## 5. Use cases
- **F-07.UC1** Given a buyer on a product page, When they tap the maker link, Then they see that artist's page with their works.
- **F-07.UC2** Given an artist who hasn't added a signature, When their page loads, Then their name appears in the signature slot.
- **F-07.UC3** Given an artist with no published works, When their page loads, Then it shows a next step instead of an empty grid.

## 6. Acceptance criteria
- [ ] F-07.R1, R6: full and minimal profiles both render cleanly (unit).
- [x] F-07.R2: name fallback when `signatureUrl` is absent (`ArtistCard`).
- [ ] F-07.R3, R4: only published works listed (api + e2e).
- [ ] F-07.R5: badge with explanation for verified artists only (unit).
- [ ] F-07.R7: no phone or payout data in the rendered page (e2e).
- [ ] F-07.R9: no horizontal scroll from 320px (e2e).

## 7. Copy keys
`common.badge`, `common.badgeNote`, `common.toman`. New copy needed (translation-quality review): works section heading, no-works message, photo alt default.

## 8. References
- Product Spec §A (signature usage), §C.3, §D.1 · Brand Spec §1, §3 (glossary), §8, §9 · Technical Spec §5.3, §6.1, §7.
- Code: `src/components/ArtistCard/`, `src/types/listing.ts` (`Artist`), `src/fixtures/listings.ts`.

## 9. Open questions
- Route for the artist page (not decided anywhere).
- `Artist` has `photoUrl`; `ArtistDetail` has `bio` (Phase 6).
- Does the page get a verse? Brand §4 allows verses only in heroes and lists none for artist pages, so assume none unless Brand Spec adds one.
- What next step does an artist page with no published works suggest (UC3)?
- Does the page show reviews (F-14) or a report link (F-15)?
- Order of works (newest first?).
