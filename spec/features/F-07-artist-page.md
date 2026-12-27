# F-07 Artist page

**Status:** built · **Phase:** 2, 6 (story and workshop photo) · **Depends on:** F-06, F-11, F-13 · **Used by:** F-06

## 1. Summary
The public page of one artist at `/artists/[id]`: who they are, where they work, their craft, their signature, their story and their works. It carries the brand's single idea — every piece is signed by the person who made it — and lets buyers see the maker behind a work.

## 2. Definitions
- **profile** — display name, workshop or hands photo, craft and city (Product Spec §C.3), and the story.
- **story** — the artist's own text about their work (F-11.R14, up to 1,200 characters), shown under «درباره‌ی {name}».
- **signature** — the artist's drawn or uploaded signature image; when absent, nothing stands in for it.
- **works** — the artist's public works, as product cards.

## 3. Users and entry points
- Buyers, from the byline or maker card on a product page (F-06), the story link «بیشتر درباره‌ی {name}» (F-06.R13), or a direct link.

## 4. Requirements
- **F-07.R1** The page MUST show the artist's display name, photo, craft and city. (The short bio became the story, R11.)
- **F-07.R2** (changed 2026-12-26: the Nastaliq name stand-in was removed, 5ac2ea3) The page MUST show the artist's signature when they have one; when they have none, nothing stands in for it (their name is already the page heading).
- **F-07.R3** The page MUST list the artist's public works as product cards (photo with the artist's alt text, else the title; title; price in Toman; the inline verified icon after the name when verified, F-13), newest first, under «کارهای {name}», each linking to `/works/[id]` (F-06). (changed 2026-12-27: `getArtist` now reads `image_alt`, so card photos carry the artist's alt text like everywhere else.)
- **F-07.R4** Works the team has hidden (F-18.R4) MUST NOT be listed (Technical Spec §6.1; works publish on creation, F-11).
- **F-07.R5** When the artist is verified, the page MUST show «دست‌ساز تأییدشده» with its explanation (F-13; Brand glossary).
- **F-07.R6** Optional profile fields the artist left empty (photo, craft, city, story, signature) MUST be omitted, not shown blank (Product Spec §C.2: "asked later, when needed"); a missing photo shows a neutral person icon.
- **F-07.R7** The artist's phone and payout details MUST NOT appear (Technical Spec §5.3).
- **F-07.R8** Names, craft and city MUST be bidi-isolated so mixed-direction text doesn't reorder the line.
- **F-07.R9** The works grid follows Brand Spec §8: 2 columns on phones, 3–4 on desktop. Page spacing follows Brand Spec §8.1 (artist row); kit screen «صفحه‌ی هنرمند» (§12).
- **F-07.R10** The page SHOULD be server-rendered (Technical Spec §7).
- **F-07.R11** The artist's story (F-11.R14) MUST appear under its own heading «درباره‌ی {name}», between the head and the works, with its paragraphs kept (owner request, 2026-12-26). The photo slot shows a workshop or hands photo when there is one; sample artists never use a stranger's face.
- **F-07.R12** An artist with no public works MUST see «{name} هنوز کاری منتشر نکرده است.» with «دیدن همه‌ی کارها» to `/shop` instead of an empty grid (UC3).
- **F-07.R13** An unknown artist id MUST show the not-found page (F-20) (changed 2026-12-27: and answer with HTTP status 404 — the request proxy checks that the subject exists before the page streams, `pageExists`, `src/api/exists.ts`; Technical §10.7.)

## 5. Use cases
- **F-07.UC1** Given a buyer on a product page, When they tap the maker link, Then they see that artist's page with their works.
- **F-07.UC2** Given an artist who hasn't added a signature, When their page loads, Then no signature or stand-in is shown and their name is the heading.
- **F-07.UC3** Given an artist with no published works, When their page loads, Then it shows a next step instead of an empty grid.

## 6. Acceptance criteria
- [ ] F-07.R1, R6: full and minimal profiles both render cleanly (unit).
- [ ] F-07.R2, UC2: signature image shown when present, nothing when absent (unit).
- [x] F-07.R3, UC1: the maker's works listed, product page links to the artist (`e2e/artist.spec.ts`).
- [ ] F-07.R4: hidden works not listed on the artist page (api + e2e).
- [x] F-07.R5: badge with explanation for verified artists, none for unverified (`e2e/artist.spec.ts`).
- [ ] F-07.R7: no phone or payout data in the rendered page (e2e).
- [x] F-07.R9: no horizontal scroll from 320px; `--page-top` under the header (`e2e/layout.spec.ts`, `e2e/spacing.spec.ts`, `e2e/sizing.spec.ts`).
- [x] F-07.R11: story under «درباره‌ی {name}», paragraphs kept, workshop photo (`src/components/ArtistProfile/ArtistProfile.test.tsx`).
- [x] F-07.R12, UC3: no-works next step (`src/components/ArtistProfile/ArtistProfile.test.tsx`).
- [x] F-07.R13: unknown artist → not-found (`e2e/artist.spec.ts`).
- [ ] F-07.R13: the 404 status for an unknown artist (not covered by a test; `e2e/admin-ops.spec.ts` checks it for works).
- [x] axe clean on `/artists/maryam` (`e2e/a11y.spec.ts`).

## 7. Copy keys
`common.badge`, `common.badgeNote`, `common.toman`, `common.artist.works`, `common.artist.noWorks`, `common.artist.browseAll`, `about.heading`.

## 8. References
- Product Spec §A (signature usage), §C.3, §D.1 · Brand Spec §1, §3 (glossary), §8, §8.1, §9, §12 · Technical Spec §5.3, §6.1, §7.
- Code: `src/app/artists/[id]/page.tsx`, `src/components/ArtistProfile/`, `src/api/rows.ts` (`toListing`, alt fallback), `src/components/ResultsGrid/`, `src/components/VerifiedBadge/`, `src/api/artists.ts` (`getArtist`), `src/proxy.ts`, `src/api/exists.ts` (`pageExists`), `src/types/listing.ts` (`Artist`, `ArtistDetail`), `db/migrations/005_artist_story.sql`.

## 9. Open questions
- Does the page show reviews (F-14) or a report link (F-15)? (Neither today.)

## 10. Decisions and implementation notes
- Route: `/artists/[id]` (Phase 2).
- `Artist.photoUrl` (workshop or hands photo) and `ArtistDetail.bio` (the story) exist; `artists.photo_url` and the 1,200-character limit on `bio` come from `db/migrations/005_artist_story.sql` (Phase 6).
- No verse on the artist page (Brand §4 lists none for it).
- No-works next step: «دیدن همه‌ی کارها» to `/shop` (R12).
- Order of works: newest first (`published_at desc`).
- 2026-12-27: `getArtist` selects `w.image_alt`; before, artist-page cards fell back to the title as alt text.
- Header: the buyer switch link «هنرمند هستید؟ فروش در دستینه» to `/go/sell`; the profile streams inside a `Suspense` boundary.
- The workshop photo has empty alt (decorative next to the name heading).
