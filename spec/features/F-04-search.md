# F-04 Search

**Status:** partly built (search field and empty-state component only) · **Phase:** 2 · **Depends on:** F-02 · **Used by:** F-06

## 1. Summary
Free-text search over the catalog at `/search?q=…`. It is the buyer's main way in: the `/shop` search field and the occasion/type chips all land here. Results show only published handmade works, and a search with no matches never ends in a dead end.

## 2. Definitions
- **query** — the trimmed text in `q`; an empty query is never submitted.
- **results grid** — the product cards matching the query (F-02/strip card shape).
- **zero-result state** — the page shown when a query matches nothing: a short message plus suggested next steps.
- **next step** — a link to another occasion or a related category (F-05).

## 3. Users and entry points
- Buyers, from the `/shop` search field (F-02.UC1), the occasion and type chips (F-02.R2), or `/search?q=…` directly.

## 4. Requirements
- **F-04.R1** `/search?q=<query>` MUST show results for the query; the page MUST repeat the search field, prefilled with the query.
- **F-04.R2** Results MUST include only published works (Technical Spec §6.1) by independent makers; nothing else appears in the grid.
- **F-04.R3** Each card MUST show photo, title, price in Toman with Persian digits, maker's name, and the verified badge when the maker is verified (F-13).
- **F-04.R4** Each card MUST link to its product page `/works/[id]` (F-06).
- **F-04.R5** The grid MUST be 2 columns on phones and 3–4 on desktop, never dense (Brand Spec §8).
- **F-04.R6** No ads and no paid placement in or around results (Principles 3; Technical Spec §6.3).
- **F-04.R7** A query with no matches MUST show the zero-result state: the message «برای «…» چیزی پیدا نکردیم. شاید این‌ها را بپسندید:» with the query in place of «…», and at least two next steps.
- **F-04.R8** A chip from F-02 MUST land on this page with the chip text as the query.
- **F-04.R9** The search field is the page's only `seal` primary; no verse on results.
- **F-04.R10** Results SHOULD be server-rendered for fast first load (Technical Spec §3.1, §7).

## 5. Use cases
- **F-04.UC1 (was UC-2)** Given a buyer searches for a term with no matches, When the results page loads, Then they see a short, friendly message and at least two suggested next steps — never a dead end.
- **F-04.UC2** Given a buyer on `/shop`, When they tap «زیورآلات», Then they see `/search?q=زیورآلات` with matching works.
- **F-04.UC3** Given a query that matches an unpublished draft, When results load, Then the draft is not shown.

## 6. Acceptance criteria
- [ ] F-04.R1, R8: chip and field both land on `/search?q=…` with the field prefilled (e2e).
- [ ] F-04.R2, UC3: unpublished works never appear (api test).
- [ ] F-04.R3, R4: card content and link (unit + e2e).
- [ ] F-04.R5: grid columns at 390 / 1280px; no horizontal scroll from 320px (e2e).
- [ ] F-04.R7, UC1: zero-result state shows the query and ≥ 2 next-step links (e2e).
- [ ] F-04.R9: exactly one `seal` primary, no verse (e2e).
- [x] Search field submits `q` to `/search` and ignores an empty query (`SearchBar.test.tsx`).

## 7. Copy keys
`home.hero.search`, `home.hero.searchPlaceholder`, `home.empty`, `common.badge`, `common.toman`. New copy needed (translation-quality review): results heading / result count, next-step section labels.

## 8. References
- Product Spec §B.1, §B.4, §B.6, UC-2 · Brand Spec §3 (search empty state), §8 · Technical Spec §3.1, §6.
- Code: `src/components/SearchBar/`, `src/components/ChipGroup/` (`searchPath`), `src/components/EmptyState/`, `src/components/ProductCard/`, `src/components/ShopHero/`.

## 9. Open questions
- `home.empty` reads «شاید این‌ها را بپسندید:» but Brand Spec §3 says «شاید این‌ها را بپسندید:». Which is approved?
- UC-1 talks about items *tagged* for Yalda, but F-02 chips run a free-text search. Should occasion and type chips go to F-05 browse (tag match) instead of `/search?q=`?
- What does a query match: title only, or also description, materials, category, maker name, city?
- Persian normalization (Arabic ي/ك, ZWNJ, digit systems) for queries.
- Can price/category filters (F-05) also be applied to search results?
- Result order (relevance, newest), and paging vs. "show more".
- Which next steps the zero-result state offers, and who picks them (fixed list or F-18 curation).
