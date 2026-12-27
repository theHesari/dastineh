# F-04 Search

**Status:** built · **Phase:** 2 · **Depends on:** F-02 · **Used by:** F-05, F-06

## 1. Summary
Free-text search over the catalog at `/search?q=…`. It is the buyer's main way in: the `/shop` search field and the type chips land here, and the same page carries the browse filters (F-05). Results show only public handmade works, and a search with no matches never ends in a dead end.

## 2. Definitions
- **query** — the trimmed text in `q`. On `/shop` an empty query is never submitted; on `/search` submitting an empty box drops `q` (F-05.R15).
- **public work** — a work not hidden by the team (`hidden_at is null`); works publish on creation (F-11), so there are no drafts.
- **results grid** — the product cards matching the query (same card as the F-02 strip).
- **zero-result state** — the page shown when nothing matches: a short message plus suggested next steps.
- **next step** — a link to an occasion's results (`/search?occasion=<slug>`).

## 3. Users and entry points
- Buyers, from the `/shop` search field (F-02.UC1), the type chips (F-02.R2), the search field on any results page, or `/search?q=…` directly.

## 4. Requirements
- **F-04.R1** `/search?q=<query>` MUST show results for the query; the page MUST repeat the search field, prefilled with the query, under the H1 «جست‌وجو».
- **F-04.R2** Results MUST include only public works (Technical Spec §6.1); works the team hid (F-18) never appear. (changed 2026-12-26: works publish on creation (F-11) and the team can hide them (F-18), so "published" means "not hidden".)
- **F-04.R3** Each card MUST show photo, title, price in Toman with Persian digits, maker's name · city (separator left out with no city), and, when the maker is verified, the verified icon right after the name (F-13, `VerifiedBadge mode="inline"`). (changed 2026-12-27: the badge is an inline icon after the name, not on the photo.)
- **F-04.R4** Each card MUST link to its product page `/works/[id]` (F-06).
- **F-04.R5** The grid MUST be 2 columns on phones and 3–4 on desktop, never dense (Brand Spec §8).
- **F-04.R6** No ads and no paid placement in or around results (Principles 3; Technical Spec §6.3).
- **F-04.R7** A query with no matches MUST show the zero-result state: «برای «…» چیزی پیدا نکردیم. شاید این‌ها را بپسندید:» with the query in place of «…», and the active occasions as next-step links. With no query (filters only) the message is «کاری با این فیلترها پیدا نکردیم.».
- **F-04.R8** Type chips from F-02 MUST land on this page as `/search?category=<slug>`; occasion chips from F-02 open the occasion page instead (F-19). (changed 2026-12-25: chips filter by slug, not by chip text as `q`; 2026-12-26: occasion chips moved to `/occasions/<slug>`.)
- **F-04.R9** The search button is the page's only `seal` primary (filters and paging use ghost buttons); no verse on results.
- **F-04.R10** Results SHOULD be server-rendered for fast first load (Technical Spec §3.1, §7); they stream inside a Suspense boundary.
- **F-04.R11** A query matches a work when every word appears in its title or maker's name. Query and stored text are normalised: Arabic ي/ك → Persian ی/ک, ZWNJ, tatweel and diacritics → space, spaces collapsed, lower case; a word also matches the text with spaces removed, so compounds typed without the half-space are found. `%`, `_` and `\` match literally.
- **F-04.R12** Above the grid, the result count «<n> کار» in Persian digits, announced politely (`aria-live`); the line is empty when nothing matches.
- **F-04.R13** Results are newest first, 24 per page, with «صفحه‌ی قبل» / «صفحه‌ی بعد» ghost links (`Pager`, hidden with one page) that keep the query and filters and update the results in place (F-05.R15); a page past the end shows the last real page.
- **F-04.R14** URL parameters are untrusted: only the first value is used, NUL characters are dropped, each value is capped at 100 characters, blanks are ignored, and `page` must be a safe positive integer. Unknown or crafted values MUST render the page (200), never an error.
- **F-04.R15** On `/shop` the search field is a `next/form` GET form to `/search` (client-side navigation, works without JavaScript). On `/search` it does not navigate: submitting pushes the new URL with `history.pushState` and the results load in place through TanStack Query and the `loadSearch` server action, keeping the other filters (F-05.R15); without JavaScript the plain form still submits `q`. (changed 2026-12-27: `/search` updates in place instead of navigating.)
- **F-04.R16** The header carries the buyer switch link «هنرمند هستید؟ فروش در دستینه» to `/go/sell`.

## 5. Use cases
- **F-04.UC1 (was UC-2)** Given a buyer searches for a term with no matches, When the results page loads, Then they see a short, friendly message and at least two suggested next steps — never a dead end.
- **F-04.UC2** Given a buyer on `/shop`, When they tap «زیورآلات», Then they see `/search?category=jewelry` with matching works. (changed 2026-12-25: was `/search?q=زیورآلات`.)
- **F-04.UC3** Given a query that matches a work the team hid, When results load, Then the work is not shown. (changed 2026-12-26: there are no drafts; hiding is the only way a work leaves the catalog.)
- **F-04.UC4** Given a buyer types «كاسه» with an Arabic ک, When they submit, Then they see the bowls and the field still shows «كاسه».

## 6. Acceptance criteria
- [x] F-04.R1, UC4: search from `/shop` lands on results with the field prefilled (`e2e/search.spec.ts`).
- [ ] F-04.R8, UC2: a type chip on `/shop` lands on `/search?category=…` (no e2e from `/shop`; chip filtering is covered in `e2e/search.spec.ts`).
- [x] F-04.R2, UC3: a hidden work disappears from search (`e2e/team-reports.spec.ts`).
- [x] F-04.R3, R4: card content (`src/components/ProductCard/ProductCard.test.tsx`); the verified icon follows the maker's name (`e2e/layout.spec.ts`); a card opens its product page (`e2e/no-reload.spec.ts`).
- [x] F-04.R5 (phones): two columns at 390px and no horizontal scroll from 320px (`e2e/layout.spec.ts`).
- [ ] F-04.R5 (desktop): 3–4 columns at 1280px (no test).
- [x] F-04.R7, UC1: zero-result message with the query and ≥ 2 `/search?` links (`e2e/search.spec.ts`).
- [ ] F-04.R9: exactly one `seal` primary, no verse on `/search` (no test).
- [x] F-04.R11: Arabic letters, ZWNJ and compounds without the half-space (`src/api/catalog.test.ts`, `e2e/search.spec.ts`).
- [x] F-04.R13: newest first, page counts, past-the-end clamps (`src/api/catalog.test.ts`); paging keeps filters (`src/lib/searchHref.test.ts`).
- [ ] F-04.R13: pager links update the results in place (not covered by a test).
- [x] F-04.R14: param cleaning (`src/lib/searchParams.test.ts`); crafted and unknown URLs render (`e2e/search.spec.ts`).
- [x] F-04.R15: field submits trimmed `q` and ignores an empty query (`src/components/SearchBar/SearchBar.test.tsx`); search submit on `/search` without reload (`e2e/no-reload.spec.ts`); an emptied box drops `q` (`e2e/search.spec.ts`).
- [x] `/search?q=…` has no axe violations (`e2e/a11y.spec.ts`).

## 7. Copy keys
`search.title`, `search.results`, `search.noMatch`, `search.prev`, `search.next`, `home.hero.search`, `home.hero.searchPlaceholder`, `home.hero.occasionsLabel`, `home.empty`, `home.switchToSell`, `common.badge`, `common.toman`.

## 8. References
- Product Spec §B.1, §B.4, §B.6, UC-2 · Brand Spec §3 (search empty state), §8 · Technical Spec §3.1, §6.
- Code: `src/app/search/page.tsx`, `src/features/search/SearchResults.tsx` (first render on the server), `src/features/search/SearchView.tsx` (in-place updates), `src/features/search/actions.ts` (`loadSearch`), `src/api/works.ts` (`searchWorks`), `src/lib/normalize.ts`, `src/lib/searchParams.ts`, `src/lib/searchHref.ts`, `src/components/{SearchBar,FilterBar,ResultsGrid,Pager,EmptyState,LinkChips,ProductCard,VerifiedBadge}/`, `db/migrations/001_catalog.sql` (`search_text`, `search_compact`).

## 9. Open questions
- Digit systems in queries: `normalizeFa` does not map Persian, Arabic-Indic and Latin digits to one form. Should it?

## 10. Decisions and implementation notes
- Empty-state wording (was open): `home.empty` and Brand Spec §3 read the same, «برای «…» چیزی پیدا نکردیم. شاید این‌ها را بپسندید:».
- Chips (was open): type chips use `category`, occasion chips open F-19 pages; neither runs a free-text search.
- What a query matches (was open): title and maker's name only (`search_text`, built from them at seed and at work creation). Description, materials, category and city are not searched.
- Persian normalisation (was open): see R11.
- Filters on search (was open): yes; `q`, `occasion`, `category`, `min`, `max` combine on one page (F-05).
- Order and paging (was open): newest first, 24 per page, prev/next links.
- 2026-12-27: the first render is on the server (`SearchResults`); later changes (search, filters, price, paging, next-step chips) go through `SearchView`, which pushes the URL and refetches; the old results stay, dimmed, until the new arrive (`aria-busy`).
- Next steps (was open): the active occasions from the team list (F-18), each linking to `/search?occasion=<slug>`; not curated separately.
- `ChipGroup` no longer has a `searchPath` mode (`?q=<chip text>`); chips on landings and results are `LinkChips`.
