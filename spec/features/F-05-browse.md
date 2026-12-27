# F-05 Browse and filters

**Status:** built · **Phase:** 2 · **Depends on:** F-02, F-04 · **Used by:** F-06, F-19

## 1. Summary
Browsing the catalog without typing: by occasion (یلدا، نوروز، هدیه) and by type of work, narrowed with a price range. It lives on the F-04 results page (`/search`), whose filter bar combines with any query. It serves buyers who know the reason or the kind of thing, not the word.

## 2. Definitions
- **occasion** — as F-02/occasion; seasonal, team-editable, only active ones shown (F-18).
- **type of work** — as F-02/type of work (Product Spec calls it "space"); the same list as **category**.
- **category** — the type an artist picks for each work (F-11), from one fixed list owned by the Dastineh team.
- **filter** — a narrowing control on the results page: occasion chips, type chips and a price range.
- **filter bar** — one compact chip row (occasions │ types) and the price form, above the grid.
- **browse list** — the grid of works for the current filters (F-04/results grid).

## 3. Users and entry points
- Buyers, from the F-02 type chips (`/search?category=<slug>`), next-step links on the zero-result state (`/search?occasion=<slug>`), the filter bar on `/search`, and links on product pages (F-06). The F-02 occasion chips open occasion pages (F-19) instead.

## 4. Requirements
- **F-05.R1** Buyers MUST be able to browse works by occasion and by type of work (= category): `/search?occasion=<slug>` and `/search?category=<slug>`.
- **F-05.R2** The filter bar MUST offer occasion chips, type chips and a price range («قیمت (تومان)», «از» / «تا», «اعمال فیلترها»).
- **F-05.R3** A browse list MUST include only public works (F-04.R2).
- **F-05.R4** Cards MUST show photo, title, price in Toman with Persian digits, maker's name · city, and the verified badge on the photo when verified (F-13); each links to `/works/[id]` (F-06).
- **F-05.R5** The grid MUST be 2 columns on phones and 3–4 on desktop, never dense (Brand Spec §8).
- **F-05.R6** An empty list (including after filtering) MUST suggest a next step: the active occasions as links (Product Spec §B.6), with «کاری با این فیلترها پیدا نکردیم.» when there is no query (F-04.R7).
- **F-05.R7** No ads and no paid placement (Principles 3; Technical Spec §6.3).
- **F-05.R8** Occasions and types shown MUST come from the database (team-edited, F-18), not be hard-coded; switched-off occasions are not shown.
- **F-05.R9** Filter controls MUST be keyboard reachable with visible focus, ≥ 44×44px, and selected state not shown by color alone (Technical Spec §2).
- **F-05.R10** The price range MUST accept Persian, Arabic-Indic or Latin digits with ٬ , ، or spaces as separators (Technical Spec §1.4); a value that does not parse to 1–1,000,000,000 Toman is ignored.
- **F-05.R11** Filters combine in the URL (`q`, `occasion`, `category`, `min`, `max`) and keep each other: a chip toggles its own filter (tap again to remove), the price form keeps `q`, `occasion` and `category`, and any filter change resets paging. The selected chip carries `aria-current`.
- **F-05.R12** Chips are links and the price form is a GET form with client-side navigation, so filtering never reloads the page and works without JavaScript.
- **F-05.R13** An unknown occasion or category slug MUST render an empty list with next steps, never an error.
- **F-05.R14** (Phase 8) A product card's photo zooms in slowly (to 106%, `--t-calm` 0.7s, settling curve) on hover and keyboard focus; the title turns `seal`. Nothing moves under reduced motion. Applies to every card grid and the landing tiles.
- **F-05.R15** (owner, 2026-12-27) On `/search`, changing a filter chip, the price range, the search text or the page MUST update the results in place: the URL changes (`history.pushState`, so links can be shared and Back works) and the results come from TanStack Query; the page never navigates, reloads or blanks, the old results stay (dimmed) until the new ones arrive, and the scroll position stays. Without JavaScript the chips and form still work as links/GET.
- **F-05.R16** (owner, 2026-12-27) Every product list (`ProductList`: search, occasion pages, the `/shop` fresh works, the artist page, the artist's dashboard) shows 2–3 rows — 12 works in auto columns, 6 in the three equal columns of a landing section — then, while more exist, the last row fades into the page (a soft shadow) under an outline «کارهای بیشتر» that adds the next rows in place (search fetches the next page with TanStack Query `useInfiniteQuery`); screen readers hear «{n} کار دیگر نشان داده شد.». At the end the fade and button go. Replaces the search pager.
- **F-05.R17** (owner, 2026-12-27) Once any filter is on, the search page shows «پاک کردن فیلترها» after the price form; it clears occasion, type and price in place (F-05.R15) and keeps the search text.

## 5. Use cases
- **F-05.UC1 (was UC-1)** Given a buyer on `/shop` in Azar, When they tap «یلدا», Then they see handmade items tagged for Yalda on `/occasions/yalda` (F-19), each with price and maker, and can add one to the cart in at most 3 taps from `/shop`. (changed 2026-12-26: the chip opens the occasion page, not `/search?occasion=yalda`.)
- **F-05.UC2** Given a buyer browsing «زیورآلات», When they set a price range, Then only works inside it remain.
- **F-05.UC3** Given filters that match nothing, When the list updates, Then the buyer sees next-step links instead of an empty grid.

## 6. Acceptance criteria
- [x] F-05.R16: reveal, server page and announcement (`ProductList.test.tsx`); 12 → 21 on `/search` (`e2e/search.spec.ts`).
- [x] F-05.R17: appears with a filter, clears in place, keeps the text (`e2e/search.spec.ts`).
- [x] F-05.R15: filters, price and search change the URL without a navigation (`e2e/no-reload.spec.ts`, `e2e/search.spec.ts`).
- [x] F-05.R14: the card photo scales past 104% on hover (`e2e/sizing.spec.ts`).
- [x] F-05.R1: the «یلدا» filter shows the Yalda works and marks the chip `aria-current` (`e2e/search.spec.ts`); occasion and category queries (`src/api/catalog.test.ts`).
- [x] F-05.R2, R11, UC2: occasion + type combine in the URL (`e2e/search.spec.ts`); category + price narrow the list (`src/api/catalog.test.ts`); toggling keeps other filters and resets the page (`src/lib/searchHref.test.ts`).
- [x] F-05.R3: a hidden work leaves the list (`e2e/team-reports.spec.ts`).
- [x] F-05.R4: card content (`src/components/ProductCard/ProductCard.test.tsx`); start-aligned text and badge on the photo (`e2e/layout.spec.ts`).
- [x] F-05.R5 (phones): two columns at 390px; no horizontal scroll from 320px (`e2e/layout.spec.ts`).
- [ ] F-05.R5 (desktop): 3–4 columns at 1280px (no test).
- [ ] F-05.R6, UC3: a filters-only empty list shows ≥ 1 next-step link (only the query case is tested, `e2e/search.spec.ts`).
- [x] F-05.R8: renamed and switched-off occasions show on `/shop` chips (`e2e/team-curation.spec.ts`); taxonomy from the database (`src/api/catalog.test.ts`).
- [x] F-05.UC1: `/shop` → «یلدا» → card → «افزودن به سبد» in 3 taps (`e2e/work.spec.ts`).
- [x] F-05.R9: the selected chip carries a check icon as well as `aria-current` (Phase 7, `LinkChips.test.tsx`); axe on `/search?occasion=yalda` (`e2e/a11y.spec.ts`). Keyboard walk not yet tested.
- [x] F-05.R10: price range with Persian digits and ٬ (`e2e/search.spec.ts`); parsing (`src/lib/money.test.ts`).
- [x] F-05.R12: price filter without reload (`e2e/no-reload.spec.ts`).
- [x] F-05.R13: unknown filters and past-the-end pages return 200 (`e2e/search.spec.ts`, `src/api/catalog.test.ts`).

## 7. Copy keys
`home.hero.occasionsLabel`, `home.hero.spacesLabel`, `search.price`, `search.priceMin`, `search.priceMax`, `search.apply`, `search.noMatch`, `common.badge`, `common.toman`, `common.buttons.addToCart`.

## 8. References
- Product Spec §A.2.2, §B.2–§B.4, §B.6, UC-1 · Brand Spec §3 (occasion and type shortcuts), §8, §11 · Technical Spec §1.4, §2, §6.
- Code: `src/features/search/SearchResults.tsx`, `src/components/FilterBar/`, `src/components/LinkChips/`, `src/components/ChipGroup/ChipGroup.module.css` (chip styles), `src/lib/searchHref.ts`, `src/lib/money.ts` (`parseToman`), `src/api/works.ts` (`searchWorks`), `src/api/taxonomy.ts`, `db/migrations/001_catalog.sql`, `db/migrations/003_team.sql`.

## 9. Open questions
- None.

## 10. Decisions and implementation notes
Decided 2026-12-25 (implementer's calls, owner may change):
- Routes: one results page. `/search?q=` (text, F-04), `/search?occasion=<slug>`, `/search?category=<slug>`; params combine. F-02 type chips link with `category`, not `q`.
- «نوع کار» and the artist's "category" are one list: fixed, owned by the Dastineh team (seeded; edited in F-18). Artists pick from it.
- Occasion tags: the artist may tick occasions when adding a work (any occasion, even switched off); the team can adjust them (F-18).
- Default order newest first; 24 works per page.
- No verified-only filter for now.

Decided 2026-12-26:
- Occasion results vs occasion pages (was open): the `/shop` occasion chips open `/occasions/<slug>` (F-19: verse, art, its works); `/search?occasion=<slug>` stays as the filter that combines with text, type and price, and is where the zero-result next steps point.
