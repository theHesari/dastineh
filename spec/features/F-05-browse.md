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
- **F-05.R4** Cards MUST show photo, title, price in Toman with Persian digits, maker's name · city, and the verified icon right after the maker's name when verified (F-13, `VerifiedBadge mode="inline"`); each links to `/works/[id]` (F-06). (changed 2026-12-27: the badge is an inline icon after the name, not on the photo.)
- **F-05.R5** The grid MUST be 2 columns on phones and 3–4 on desktop, never dense (Brand Spec §8).
- **F-05.R6** An empty list (including after filtering) MUST suggest a next step: the active occasions as links (Product Spec §B.6), with «کاری با این فیلترها پیدا نکردیم.» when there is no query (F-04.R7).
- **F-05.R7** No ads and no paid placement (Principles 3; Technical Spec §6.3).
- **F-05.R8** Occasions and types shown MUST come from the database (team-edited, F-18), not be hard-coded; switched-off occasions are not shown.
- **F-05.R9** Filter controls MUST be keyboard reachable with visible focus, ≥ 44×44px, and selected state not shown by color alone (Technical Spec §2).
- **F-05.R10** The price range MUST accept Persian, Arabic-Indic or Latin digits with ٬ , ، or spaces as separators (Technical Spec §1.4); a value that does not parse to 1–1,000,000,000 Toman is ignored.
- **F-05.R11** Filters combine in the URL (`q`, `occasion`, `category`, `min`, `max`) and keep each other: a chip toggles its own filter (tap again to remove), the price form keeps `q`, `occasion` and `category`, and any filter change resets paging. The selected chip carries `aria-current`.
- **F-05.R12** Chips are real links and the price form is a `next/form` GET form (with `q`, `occasion`, `category` as hidden fields), so filtering works without JavaScript; with JavaScript on `/search` a plain click or submit is caught and updates the results in place (R15), while modified clicks (new tab) keep the link. (changed 2026-12-27: filtering on `/search` no longer navigates; see R15.)
- **F-05.R13** An unknown occasion or category slug MUST render an empty list with next steps, never an error.
- **F-05.R14** (Phase 8) A product card's photo zooms in slowly (to 106%, `--t-calm` 0.7s, `--ease-out`) on hover and keyboard focus, and its title turns `seal` on hover and keyboard focus. Category tiles zoom the same way (name turns `seal` on hover); occasion tiles lift 3px and their drawing grows to 105% on hover. Nothing moves under reduced motion. (changed 2026-12-27: title colour on focus now built; tile behaviour stated.)
- **F-05.R15** (owner, 2026-12-27) On `/search`, changing a filter chip, the price range, the search text or the page MUST update the results in place: the URL changes (`history.pushState`, so links can be shared and Back works) and the results come from TanStack Query; the page never navigates, reloads or blanks, the old results stay (dimmed to 55%, `aria-busy`) until the new ones arrive, and the scroll position stays. Submitting an empty search box drops `q` (`SearchBar clearable`); the price fields follow the URL, also after Back/Forward (`FilterBar`). The next-step chips of the empty state and the pager update in place too. Without JavaScript the chips and form still work as links/GET. (changed 2026-12-27: empty submit and price fields on Back stated.) (changed 2026-12-27: without JavaScript the `/search` search box submits to `/search` with the active filters — `occasion`, `category`, `min`, `max` — as hidden fields (`SearchBar keep`), so a new search keeps them.)

## 5. Use cases
- **F-05.UC1 (was UC-1)** Given a buyer on `/shop` in Azar, When they tap «یلدا», Then they see handmade items tagged for Yalda on `/occasions/yalda` (F-19), each with price and maker, and can add one to the cart in at most 3 taps from `/shop`. (changed 2026-12-26: the chip opens the occasion page, not `/search?occasion=yalda`.)
- **F-05.UC2** Given a buyer browsing «زیورآلات», When they set a price range, Then only works inside it remain.
- **F-05.UC3** Given filters that match nothing, When the list updates, Then the buyer sees next-step links instead of an empty grid.

## 6. Acceptance criteria
- [x] F-05.R15: search submit and price filter change the URL without a reload (`e2e/no-reload.spec.ts` «buyer journey never reloads the page»); emptying the search box drops `q` and the price fields follow Back (`e2e/search.spec.ts` «emptying the search box drops the search; the price fields follow Back»); a chip click updates the URL (`e2e/search.spec.ts` F-05.UC1).
- [ ] F-05.R15: the scroll position stays and old results stay dimmed while loading (not covered by a test).
- [ ] F-05.R15: without JavaScript the search box keeps the active filters (not covered by a test).
- [x] F-05.R14: the card photo scales past 104% on hover (`e2e/sizing.spec.ts`).
- [ ] F-05.R14: title colour on hover/focus, tile behaviour, reduced motion (not covered by a test).
- [x] F-05.R1: the «یلدا» filter shows the Yalda works and marks the chip `aria-current` (`e2e/search.spec.ts`); occasion and category queries (`src/api/catalog.test.ts`).
- [x] F-05.R2, R11, UC2: occasion + type combine in the URL (`e2e/search.spec.ts`); category + price narrow the list (`src/api/catalog.test.ts`); toggling keeps other filters and resets the page (`src/lib/searchHref.test.ts`).
- [x] F-05.R3: a hidden work leaves the list (`e2e/team-reports.spec.ts`).
- [x] F-05.R4: card content (`src/components/ProductCard/ProductCard.test.tsx`); start-aligned text and the verified icon after the maker's name (`e2e/layout.spec.ts`).
- [x] F-05.R5 (phones): two columns at 390px; no horizontal scroll from 320px (`e2e/layout.spec.ts`).
- [ ] F-05.R5 (desktop): 3–4 columns at 1280px (no test).
- [ ] F-05.R6, UC3: a filters-only empty list shows ≥ 1 next-step link (only the query case is tested, `e2e/search.spec.ts`).
- [x] F-05.R8: renamed and switched-off occasions show on `/shop` chips (`e2e/team-curation.spec.ts`); taxonomy from the database (`src/api/catalog.test.ts`).
- [x] F-05.UC1: `/shop` → «یلدا» → card → «افزودن به سبد» in 3 taps (`e2e/work.spec.ts`).
- [x] F-05.R9: the selected chip carries a check icon as well as `aria-current` (Phase 7, `LinkChips.test.tsx`); axe on `/search?occasion=yalda` (`e2e/a11y.spec.ts`). Keyboard walk not yet tested.
- [x] F-05.R10: price range with Persian digits and ٬ (`e2e/search.spec.ts`); parsing (`src/lib/money.test.ts`).
- [x] F-05.R12: price filter without reload (`e2e/no-reload.spec.ts`).
- [ ] F-05.R12: filters work without JavaScript (not covered by a test).
- [x] F-05.R13: unknown filters and past-the-end pages return 200 (`e2e/search.spec.ts`, `src/api/catalog.test.ts`).

## 7. Copy keys
`home.hero.occasionsLabel`, `home.hero.spacesLabel`, `search.price`, `search.priceMin`, `search.priceMax`, `search.apply`, `search.noMatch`, `common.badge`, `common.toman`, `common.buttons.addToCart`.

## 8. References
- Product Spec §A.2.2, §B.2–§B.4, §B.6, UC-1 · Brand Spec §3 (occasion and type shortcuts), §8, §11 · Technical Spec §1.4, §2, §6.
- Code: `src/features/search/SearchResults.tsx`, `src/features/search/SearchView.tsx`, `src/features/search/actions.ts` (`loadSearch`), `src/components/FilterBar/`, `src/components/SearchBar/` (`clearable`, `keep`), `src/components/Pager/`, `src/components/LinkChips/`, `src/components/ChipGroup/ChipGroup.module.css` (chip styles), `src/lib/searchHref.ts`, `src/lib/money.ts` (`parseToman`), `src/api/works.ts` (`searchWorks`), `src/api/taxonomy.ts`, `db/migrations/001_catalog.sql`, `db/migrations/003_team.sql`.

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
