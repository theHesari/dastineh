# F-02 Buyer landing

**Status:** built · **Phase:** 1 · **Depends on:** F-01 · **Used by:** F-04, F-05, F-06, F-19

## 1. Summary
The buyer's home at `/shop`: a first screen with only the verse, one search field and one row of shortcut chips (occasions and types of work), and below the fold four pieces from the workshops. Everything a buyer needs to start looking, nothing else.

## 2. Definitions
- **occasion** — a seasonal reason to buy (یلدا، نوروز، هدیه); team-editable, only active ones shown (F-18, F-19).
- **type of work** — a broad kind of item (دکور خانه، زیورآلات، ظرف و آشپزخانه); one fixed list, the same as the artist's category (F-05).
- **shortcut chip** — a chip link: an occasion chip opens its occasion page (F-19); a type chip opens the results filtered by that type (F-05).
- **scroll cue** — the round arrow at the bottom centre of the first screen that glides to the strip.
- **strip** — the «تازه از کارگاه‌ها» row of product cards.

## 3. Users and entry points
- Buyers, from the buyer door (F-01), the switch link on F-03, or `/shop` directly.

## 4. Requirements
- **F-02.R1** Hero: the buyer verse as headline (same verse as its door), then the search field, whose submit button is the page's only primary action (`seal`). A visually hidden H1 («دستینه، کار دست، با امضای سازنده‌اش»).
- **F-02.R1a** (owner, 2026-12-26) The first screen holds only the hero (verse, search, chip row), one window tall, with 40% of the window as air above the verse; the works start below the fold. A round arrow («رفتن به فهرست کارها») at the bottom centre bobs gently (still under reduced motion), glides to the works and moves focus to the strip heading. Spacing: Brand Spec §8.1, `/shop` row.
- **F-02.R2** One compact chip row: occasions, a quiet divider (hidden on phones), then types of work; the group labels «مناسبت‌ها» and «نوع کار» are read by screen readers only. Occasion chips link to `/occasions/<slug>` (F-19); type chips link to `/search?category=<slug>` (F-05). (changed 2026-12-26: occasion chips moved from `/search?occasion=` to the occasion pages, and the two labelled groups became one row to take less space.)
- **F-02.R3** The strip shows four works with photo, title, maker name · city, the verified badge on the photo when verified (F-13), and price in Toman; each card links to `/works/[id]` (F-06).
- **F-02.R4** The header has the switch link «هنرمند هستید؟ فروش در دستینه» to `/go/sell`.
- **F-02.R5** Hero, strip and header share one content edge; content is centred; no horizontal scroll from 320px.
- **F-02.R6** Chips come from the database, not from copy: active occasions and all categories, in the team's order (F-18); a renamed or switched-off occasion shows at once.
- **F-02.R7** The strip shows team-featured works first (F-18.R6), then the newest; hidden works never appear.

## 5. Use cases
- **F-02.UC1** Given a buyer on `/shop`, When they type a query and submit, Then they go to `/search?q=…`.
- **F-02.UC2** Given a buyer on `/shop`, When they tap «یلدا», Then they go to the Yalda occasion page `/occasions/yalda`.
- **F-02.UC3** Given a buyer on `/shop`, When they tap the arrow, Then the page scrolls to «تازه از کارگاه‌ها».

## 6. Acceptance criteria
- [x] F-02.R1: exactly one `seal` primary and no `indigo` primary (`e2e/landings.spec.ts`).
- [x] F-02.R1a: verse starts at ≥ 40% of the window; no work on the first screen; arrow centred near the bottom and scrolls to the strip at 1280 / 390px (`e2e/sizing.spec.ts`).
- [x] F-02.R2: occasions and types share one row (`e2e/sizing.spec.ts`); occasion chips open occasion pages (`e2e/occasions.spec.ts`, `e2e/work.spec.ts`).
- [x] F-02.R3: card unit tests — badge, bidi, long names, no city (`src/components/ProductCard/ProductCard.test.tsx`); long names stay in the card at 320px (`e2e/layout.spec.ts`).
- [x] F-02.R4: switch link e2e (`e2e/landings.spec.ts`, UC-0b).
- [x] F-02.R5: centred content and phone header on one row (`e2e/sizing.spec.ts`); no horizontal scroll at 320–1280px (`e2e/layout.spec.ts`).
- [x] F-02.R6, R7: renamed and switched-off occasions and the featured work show on `/shop` (`e2e/team-curation.spec.ts`); recent works from real data (`src/api/catalog.test.ts`).
- [x] F-02.UC1: search from `/shop` lands on results (`e2e/search.spec.ts`).
- [x] `/shop` has no axe violations (`e2e/a11y.spec.ts`).

## 7. Copy keys
`home.hero.title`, `home.hero.buyerVerse`, `home.hero.buyerPoet`, `home.hero.search`, `home.hero.searchPlaceholder`, `home.hero.occasionsLabel`, `home.hero.spacesLabel`, `home.seeWorks`, `home.strip`, `home.switchToSell`, `common.badge`, `common.toman`.

## 8. References
- Product Spec §A.2 · Brand Spec §3, §5, §8, §8.1 (`/shop` row), §12 (kit screen «خرید»).
- Code: `src/app/shop/page.tsx`, `src/components/ShopHero/`, `src/components/ScrollCue/`, `src/components/SearchBar/`, `src/components/LinkChips/`, `src/features/shop/ShopChips.tsx`, `src/features/shop/RecentStrip.tsx`, `src/components/ListingStrip/`, `src/components/ProductCard/`, `src/api/works.ts` (`listRecentWorks`), `src/api/taxonomy.ts`.

## 9. Open questions
- None.

## 10. Decisions and implementation notes
- How "recent" is chosen (was open): team-featured works first, then newest published, four cards (`listRecentWorks(4)`; F-18.R6).
- The strip reads real listings from Postgres; the Phase 1 fixtures are gone.
- `home.hero.occasions` and `home.hero.spaces` in `src/copy/home.ts` are no longer read by the page (chips come from the database).
