# F-02 Buyer landing

**Status:** built · **Phase:** 1 · **Depends on:** F-01 · **Used by:** F-04, F-05, F-06, F-19

## 1. Summary
The buyer's home at `/shop`: verse and search beside a photo of a maker's hands at work; then sections with their title in the margin — fresh works, occasions, types of work, one sentence from an artist, «couldn't find it?» — and a band inviting makers. `/sell` mirrors this layout (F-03). (changed 2026-12-27: owner's picks in the UI kit; the Phase 8 arch shelf, centred sections and artist spotlight were declined.)

## 2. Definitions
- **occasion** — a seasonal reason to buy (یلدا، نوروز، هدیه); team-editable, only active ones shown (F-18, F-19).
- **type of work** — a broad kind of item (دکور خانه، زیورآلات، ظرف و آشپزخانه); one fixed list, the same as the artist's category (F-05).
- **shortcut chip** — a chip link: an occasion chip opens its occasion page (F-19); a type chip opens the results filtered by that type (F-05).
- **margin section** — a landing section whose title sits in the start margin (and stays in view while it scrolls on wide screens), ending in «بیشتر ببینید» when there is more.
- **wish** — a buyer's request for something they could not find (F-02.R13).
- **strip** — the «تازه از کارگاه‌ها» row of product cards.

## 3. Users and entry points
- Buyers, from the buyer door (F-01), the switch link on F-03, or `/shop` directly.

## 4. Requirements
- **F-02.R1** Hero: the buyer verse as headline (same verse as its door), then the search field, whose submit button is the page's only primary action (`seal`). A visually hidden H1 («دستینه، کار دست، با امضای سازنده‌اش»).
- **F-02.R1a** (owner's pick 2026-12-27) Hero (`LandingHero`): `--page-top` under the header; verse → search → chip row on the start side, a photo of a verified maker's hands at work on the other (text 6fr │ photo 5fr, photo 4:5); phones stack text first, photo 4:3 under it. The caption «دستانِ {name}، {craft}، {city}» links to the artist page. Maker: `listMakers` (verified, workshop photo, story; most recently featured work first, then most works).
- **F-02.R1b** The search is one rounded field: a search icon, the query, and the seal «جست‌وجو» button resting inside the same box; the whole box takes the 2px ink focus line (Brand §9). Used on `/shop` and `/search`.
- **F-02.R2** One compact chip row: occasions, a quiet divider (hidden on phones), then types of work; the group labels «مناسبت‌ها» and «نوع کار» are read by screen readers only. Occasion chips link to `/occasions/<slug>` (F-19); type chips link to `/search?category=<slug>` (F-05). (changed 2026-12-26: occasion chips moved from `/search?occasion=` to the occasion pages, and the two labelled groups became one row to take less space.)
- **F-02.R3** The strip shows four works with photo, title, maker name · city, the verified badge on the photo when verified (F-13), and price in Toman; each card links to `/works/[id]` (F-06).
- **F-02.R4** The header has the switch link «هنرمند هستید؟ فروش در دستینه» to `/go/sell`.
- **F-02.R5** Hero, strip and header share one content edge; content is centred; no horizontal scroll from 320px.
- **F-02.R6** Chips come from the database, not from copy: active occasions and all categories, in the team's order (F-18); a renamed or switched-off occasion shows at once.
- **F-02.R7** The strip shows team-featured works first (F-18.R6), then the newest; hidden works never appear.
- **F-02.R8** (removed 2026-12-27: the arch shelf was declined as a cliché.)
- **F-02.R9** Below the hero, in this order, each a margin section (`Section`, Brand §8.1): «تازه از کارگاه‌ها» — six works in three equal columns, «بیشتر ببینید» to `/search`; «برای مناسبت‌ها» (R10); «بر اساس نوع کار» (R11), «بیشتر ببینید» to `/search`; «آشنایی با هنرمند» (R12); «چیزی را که می‌خواستید پیدا نکردید؟» (R13); then the band (R14). Each title has one short line under it. A section with nothing to show is left out.
- **F-02.R10** Occasions: one tile per active occasion — its line drawing (F-19.R4) and name — linking to `/occasions/<slug>`. Three in a row on every width. No verse here (poetry only in heroes, Brand §4).
- **F-02.R11** Types of work: each type with a cover photo, its name and «N کار»; links to `/search?category=<slug>`. Three in a row. Types with no public work are left out.
- **F-02.R12** (owner's pick 2026-12-27) «آشنایی با هنرمند» (`ArtistLine`): one sentence — the first of a verified artist's own story — set large (H1 size, 26ch, generous air), with a 48px square photo, name and craft، city small and quiet under it; «داستان کامل» goes to their page. A different maker from the hero. No works, no badge, no full story.
- **F-02.R13** (owner's pick 2026-12-27) «چیزی را که می‌خواستید پیدا نکردید؟» (`WishForm kind="wish"`): one rounded line like the search with an outline «بفرستید» inside; «+ شماره‌ی موبایلم را هم بگذارم» reveals the optional number. Up to 300 characters; errors keep what was typed; success «پیامتان رسید. ممنون که به ما گفتید.». Five a day per person (anonymous cookie, as F-15). The team reads them at `/team/wishes` (F-18.R17).
- **F-02.R14** The last section invites makers: `indigo-tint` band with the artist line drawing (F-01.R12), «هنرمند هستید؟», one line on what selling here means, and a `ghostArtist` «فروش را شروع کنید» to `/go/sell` (not prefetched, F-01.R7).

## 5. Use cases
- **F-02.UC1** Given a buyer on `/shop`, When they type a query and submit, Then they go to `/search?q=…`.
- **F-02.UC2** Given a buyer on `/shop`, When they tap «یلدا», Then they go to the Yalda occasion page `/occasions/yalda`.
- **F-02.UC3** Given a buyer who could not find a copper tea set, When they write it in «دنبال چه می‌گشتید؟» and send, Then they see the thank-you line and the team sees the request in `/team/wishes`.

## 6. Acceptance criteria
- [x] F-02.R1: exactly one `seal` primary and no `indigo` primary (`e2e/landings.spec.ts`).
- [x] F-02.R1a: hero text beside the photo on wide screens, photo under on phones, caption links to the artist, photo loads (`e2e/sizing.spec.ts`).
- [x] F-02.R9: section order; the margin title stays in view while its section scrolls; «بیشتر ببینید» → `/search` (`e2e/sizing.spec.ts`); makers and covers (`src/api/showcase.test.ts`).
- [x] F-02.R13: number only on request, errors keep input, success (`e2e/wish.spec.ts`); validation (`src/features/wish/validate.test.ts`); five-a-day cap (`src/api/wishes.test.ts`).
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
- Code: `src/app/shop/page.tsx`, `src/components/LandingHero/`, `src/components/ArtistLine/`, `src/components/SideBand/`, `src/components/SearchBar/`, `src/components/Section/`, `src/components/OccasionTiles/`, `src/components/CategoryTiles/`, `src/features/shop/LandingSections.tsx`, `src/features/wish/`, `src/api/showcase.ts`, `src/api/wishes.ts`, `src/components/LinkChips/`, `src/features/shop/ShopChips.tsx`, `src/components/ProductCard/`, `src/api/works.ts` (`listRecentWorks`), `src/api/taxonomy.ts`.

## 9. Open questions
- None.

## 10. Decisions and implementation notes
- How "recent" is chosen (was open): team-featured works first, then newest published, four cards (`listRecentWorks(4)`; F-18.R6).
- The strip reads real listings from Postgres; the Phase 1 fixtures are gone.
- Phase 8 (2026-12-26): the scroll cue (`ScrollCue`) was removed with the full-window first screen. Category covers use a stable hashed order (`md5(id)`) so they rarely repeat the fresh-works photos.
