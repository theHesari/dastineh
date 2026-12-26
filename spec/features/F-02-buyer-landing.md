# F-02 Buyer landing

**Status:** built · **Phase:** 1 · **Depends on:** F-01 · **Used by:** F-04, F-05, F-06, F-19

## 1. Summary
The buyer's home at `/shop`: a hero with the verse, one search field, one row of shortcut chips and a shelf of real works in arch frames; then fresh works, occasions, types of work, one artist, a «tell us what you couldn't find» form and an invitation for makers. (changed 2026-12-26, Phase 8: the owner found the half-empty first screen looked unfinished and asked for more sections.)

## 2. Definitions
- **occasion** — a seasonal reason to buy (یلدا، نوروز، هدیه); team-editable, only active ones shown (F-18, F-19).
- **type of work** — a broad kind of item (دکور خانه، زیورآلات، ظرف و آشپزخانه); one fixed list, the same as the artist's category (F-05).
- **shortcut chip** — a chip link: an occasion chip opens its occasion page (F-19); a type chip opens the results filtered by that type (F-05).
- **arch shelf** — the row of work photos in arch-topped frames that closes the hero.
- **wish** — a buyer's request for something they could not find (F-02.R13).
- **strip** — the «تازه از کارگاه‌ها» row of product cards.

## 3. Users and entry points
- Buyers, from the buyer door (F-01), the switch link on F-03, or `/shop` directly.

## 4. Requirements
- **F-02.R1** Hero: the buyer verse as headline (same verse as its door), then the search field, whose submit button is the page's only primary action (`seal`). A visually hidden H1 («دستینه، کار دست، با امضای سازنده‌اش»).
- **F-02.R1a** The hero starts `--page-top` under the header (no full-window first screen, no scroll arrow): verse → search → chip row → arch shelf, 24px apart. Spacing: Brand Spec §8.1, `/shop` row. (changed 2026-12-26, Phase 8: was one window tall with 40% air and a round scroll arrow.)
- **F-02.R1b** The search is one rounded field: a search icon, the query, and the seal «جست‌وجو» button resting inside the same box; the whole box takes the 2px ink focus line (Brand §9). Used on `/shop` and `/search`.
- **F-02.R2** One compact chip row: occasions, a quiet divider (hidden on phones), then types of work; the group labels «مناسبت‌ها» and «نوع کار» are read by screen readers only. Occasion chips link to `/occasions/<slug>` (F-19); type chips link to `/search?category=<slug>` (F-05). (changed 2026-12-26: occasion chips moved from `/search?occasion=` to the occasion pages, and the two labelled groups became one row to take less space.)
- **F-02.R3** The strip shows four works with photo, title, maker name · city, the verified badge on the photo when verified (F-13), and price in Toman; each card links to `/works/[id]` (F-06).
- **F-02.R4** The header has the switch link «هنرمند هستید؟ فروش در دستینه» to `/go/sell`.
- **F-02.R5** Hero, strip and header share one content edge; content is centred; no horizontal scroll from 320px.
- **F-02.R6** Chips come from the database, not from copy: active occasions and all categories, in the team's order (F-18); a renamed or switched-off occasion shows at once.
- **F-02.R7** The strip shows team-featured works first (F-18.R6), then the newest; hidden works never appear.
- **F-02.R8** Arch shelf: five photographed works by five different artists (three on phones), each in an arch-topped frame (Brand §9), every other one a step lower; each links to its work. The shelf takes each artist's earliest work, so it differs from the fresh-works strip.
- **F-02.R9** Below the hero, in this order, each a centred section with `--section` of air: «تازه از کارگاه‌ها» (R3), «برای مناسبت‌ها» (R10), «بر اساس نوع کار» (R11), «آشنایی با هنرمند» (R12, on `cream`), «چیزی را که می‌خواستید پیدا نکردید؟» (R13), and the invitation for makers (R14). A section with nothing to show is left out.
- **F-02.R10** Occasions: one tile per active occasion — its line drawing (F-19.R4) and name — linking to `/occasions/<slug>`. Three in a row on every width. No verse here (poetry only in heroes, Brand §4).
- **F-02.R11** Types of work: each type with a cover photo, its name and «N کار»; links to `/search?category=<slug>`. Three in a row. Types with no public work are left out.
- **F-02.R12** One artist: verified, with a story and a workshop photo; the one with the most recently featured work, then the most works. Photo, name, craft · city, the seal, the first paragraph of the story (four lines), «بیشتر درباره‌ی {name}», and three of their works (two on phones).
- **F-02.R13** «چیزی را که می‌خواستید پیدا نکردید؟»: what they looked for (required, up to 300 characters) and an optional mobile number; an outline «فرستادن» (the page's only primary stays the search). Field errors keep what was typed; success replaces the form with «پیامتان رسید. ممنون که به ما گفتید.». At most five requests per person a day (anonymous cookie, as F-15); the sixth shows «امروز دیگر نمی‌توانید پیام بفرستید…». The team reads them in `/team/wishes` (F-18.R17).
- **F-02.R14** The last section invites makers: `indigo-tint` band with the artist line drawing (F-01.R12), «هنرمند هستید؟», one line on what selling here means, and a `ghostArtist` «فروش را شروع کنید» to `/go/sell` (not prefetched, F-01.R7).

## 5. Use cases
- **F-02.UC1** Given a buyer on `/shop`, When they type a query and submit, Then they go to `/search?q=…`.
- **F-02.UC2** Given a buyer on `/shop`, When they tap «یلدا», Then they go to the Yalda occasion page `/occasions/yalda`.
- **F-02.UC3** Given a buyer who could not find a copper tea set, When they write it in «دنبال چه می‌گشتید؟» and send, Then they see the thank-you line and the team sees the request in `/team/wishes`.

## 6. Acceptance criteria
- [x] F-02.R1: exactly one `seal` primary and no `indigo` primary (`e2e/landings.spec.ts`).
- [x] F-02.R1a, R8: verse `--page-top` under the header; chips on one row; five arches at 1280px, three at 390px, photos load (`e2e/sizing.spec.ts`).
- [x] F-02.R9: section headings in order (`e2e/sizing.spec.ts`); R8, R11, R12 data (`src/api/showcase.test.ts`).
- [x] F-02.R13: field errors keep input, success line (`e2e/wish.spec.ts`); validation (`src/features/wish/validate.test.ts`); five-a-day cap (`src/api/wishes.test.ts`).
- [ ] F-02.R1b: search box focus line (screenshot check only).
- [x] F-02.R2: occasions and types share one row (`e2e/sizing.spec.ts`); occasion chips open occasion pages (`e2e/occasions.spec.ts`, `e2e/work.spec.ts`).
- [x] F-02.R3: card unit tests — badge, bidi, long names, no city (`src/components/ProductCard/ProductCard.test.tsx`); long names stay in the card at 320px (`e2e/layout.spec.ts`).
- [x] F-02.R4: switch link e2e (`e2e/landings.spec.ts`, UC-0b).
- [x] F-02.R5: centred content and phone header on one row (`e2e/sizing.spec.ts`); no horizontal scroll at 320–1280px (`e2e/layout.spec.ts`).
- [x] F-02.R6, R7: renamed and switched-off occasions and the featured work show on `/shop` (`e2e/team-curation.spec.ts`); recent works from real data (`src/api/catalog.test.ts`).
- [x] F-02.UC1: search from `/shop` lands on results (`e2e/search.spec.ts`).
- [x] `/shop` has no axe violations (`e2e/a11y.spec.ts`).

## 7. Copy keys
`home.hero.title`, `home.hero.buyerVerse`, `home.hero.buyerPoet`, `home.hero.search`, `home.hero.searchPlaceholder`, `home.hero.occasionsLabel`, `home.hero.spacesLabel`, `home.strip`, `home.sections.*`, `wish.*`, `home.switchToSell`, `common.badge`, `common.toman`.

## 8. References
- Product Spec §A.2 · Brand Spec §3, §5, §8, §8.1 (`/shop` row), §12 (kit screen «خرید»).
- Code: `src/app/shop/page.tsx`, `src/components/ShopHero/`, `src/components/SearchBar/`, `src/components/ArchShelf/`, `src/components/Section/`, `src/components/OccasionTiles/`, `src/components/CategoryTiles/`, `src/components/MakerSpotlight/`, `src/components/SellBand/`, `src/features/shop/LandingSections.tsx`, `src/features/wish/`, `src/api/showcase.ts`, `src/api/wishes.ts`, `src/components/LinkChips/`, `src/features/shop/ShopChips.tsx`, `src/features/shop/RecentStrip.tsx`, `src/components/ListingStrip/`, `src/components/ProductCard/`, `src/api/works.ts` (`listRecentWorks`), `src/api/taxonomy.ts`.

## 9. Open questions
- None.

## 10. Decisions and implementation notes
- How "recent" is chosen (was open): team-featured works first, then newest published, four cards (`listRecentWorks(4)`; F-18.R6).
- The strip reads real listings from Postgres; the Phase 1 fixtures are gone.
- Phase 8 (2026-12-26): the scroll cue (`ScrollCue`) was removed with the full-window first screen. Category covers use a stable hashed order (`md5(id)`) so they rarely repeat the fresh-works photos.
