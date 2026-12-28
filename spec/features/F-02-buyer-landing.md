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
- **strip** — the «تازه از کارگاه‌ها» section of product cards (six, in three columns).

## 3. Users and entry points
- Buyers, from the buyer door (F-01), the switch link on F-03, or `/shop` directly.

## 4. Requirements
- **F-02.R1** Hero: the buyer verse as headline (same verse as its door), then the search field, whose submit button is the page's only primary action (`seal`). A visually hidden H1 («دستینه، کار دست، با امضای سازنده‌اش»).
- **F-02.R1a** (owner's pick 2026-12-27) Hero (`LandingHero`): `--page-top` under the header; verse → search → chip row on the start side, a photo of a verified maker's hands at work on the other (text 6fr │ photo 5fr, photo 4:5); phones stack text first, photo 4:3 under it. The caption «دستانِ {name}، {craft}، {city}» (`home.hands`; craft and city left out when empty) links to the artist page. Maker: `listMakers(4)` (verified, workshop photo, non-empty story, at least one public work; most recently featured work first, then most works); `/shop` shows index 0 (`heroMaker(0)`), `/sell` index 1. No maker with a photo → no photo, text only.
- **F-02.R1b** The search is one rounded field: a search icon, the query, and the seal «جست‌وجو» button resting inside the same box; the whole box takes the 2px ink focus line (Brand §9). Used on `/shop` and `/search`.
- **F-02.R2** One compact chip row: occasions, a quiet divider (hidden on phones), then types of work; the group labels «مناسبت‌ها» and «نوع کار» are read by screen readers only. Occasion chips link to `/occasions/<slug>` (F-19); type chips link to `/search?category=<slug>` (F-05). (changed 2026-12-26: occasion chips moved from `/search?occasion=` to the occasion pages, and the two labelled groups became one row to take less space.)
- **F-02.R3** Each card in the strip shows the photo, title, maker name with the verified icon right after it when verified (F-13, `VerifiedBadge mode="inline"`), « · » city (left out when there is no city), and price in Toman; each card links to `/works/[id]` (F-06). (changed 2026-12-27: six works, not four; the badge is an icon after the name, not on the photo.)
- **F-02.R4** The header has the switch link «هنرمند هستید؟ فروش در دستینه» to `/go/sell`.
- **F-02.R5** Hero, strip and header share one content edge; content is centred; no horizontal scroll from 320px.
- **F-02.R6** Chips come from the database, not from copy: active occasions and all categories, in the team's order (F-18); a renamed or switched-off occasion shows at once.
- **F-02.R7** The strip shows team-featured works first (F-18.R6), then the newest; hidden works never appear.
- **F-02.R8** (removed 2026-12-27: the arch shelf was declined as a cliché.)
- **F-02.R9** Below the hero, in this order, each a margin section (`Section`, Brand §8.1): «تازه از کارگاه‌ها» — six works (`listRecentWorks(6)`) in three equal columns from 640px (two on phones), «بیشتر ببینید» to `/search`; «برای مناسبت‌ها» (R10); «بر اساس نوع کار» (R11), «بیشتر ببینید» to `/search`; «آشنایی با هنرمند» (R12); «چیزی را که می‌خواستید پیدا نکردید؟» (R13); then the band (R14). Each title has one short line under it. The occasions, types and artist sections are left out when they have nothing to show (the fresh-works section always renders). (changed 2026-12-27: fresh works are not left out when empty.)
- **F-02.R10** Occasions: one tile per active occasion — its drawing (F-19.R4) in the cream frame, never a work photo, its name and number of works — linking to `/occasions/<slug>`. (changed 2026-12-28: tiles had shown a cover photo when one existed.) Three in a row on every width. No verse here (poetry only in heroes, Brand §4).
- **F-02.R11** Types of work: each type with a cover photo, its name and «N کار»; links to `/search?category=<slug>`. Three in a row. Types with no public work are left out.
- **F-02.R12** (owner's pick 2026-12-27) «آشنایی با هنرمند» (`ArtistLine`): one sentence — the first of a verified artist's own story — set large (H1 size, 26ch, generous air), with a 48px square photo, name and craft، city small and quiet under it; the section's «داستان کامل» (`home.fullStory`) goes to their page. A different maker from the hero: `/shop` uses `listMakers` index 1 (index 0 on `/sell`); with a single maker the same person appears in both places. No works, no badge, no full story.
- **F-02.R13** (owner's pick 2026-12-27) «چیزی را که می‌خواستید پیدا نکردید؟» (`WishForm kind="wish"`): one rounded line like the search with an outline «بفرستید» inside; «+ شماره‌ی موبایلم را هم بگذارم» reveals the optional number. Up to 300 characters; errors keep what was typed; success «پیامتان رسید. ممنون که به ما گفتید.». Five a day per person (`dastineh_rid` anonymous cookie, as F-15); over the cap a warning «امروز دیگر نمی‌توانید پیام بفرستید…» keeps what was typed. The team reads them on the admin app at `/admin/messages` «پیام‌ها» (F-18.R17, F-21). (changed 2026-12-27: `/team/wishes` moved to `/admin/messages`.)
- **F-02.R14** The last section invites makers: `indigo-tint` band with the artist line drawing (F-01.R12), «هنرمند هستید؟», one line on what selling here means, and a `ghostArtist` «فروش را شروع کنید» to `/go/sell` (not prefetched, F-01.R7).

## 5. Use cases
- **F-02.UC1** Given a buyer on `/shop`, When they type a query and submit, Then they go to `/search?q=…`.
- **F-02.UC2** Given a buyer on `/shop`, When they tap «یلدا», Then they go to the Yalda occasion page `/occasions/yalda`.
- **F-02.UC3** Given a buyer who could not find a copper tea set, When they write it in «دنبال چه می‌گشتید؟» and send, Then they see the thank-you line and the team sees the request in «پیام‌ها» (`/admin/messages`).

## 6. Acceptance criteria
- [x] F-02.R1: exactly one `seal` primary and no `indigo` primary (`e2e/landings.spec.ts`).
- [x] F-02.R1a: hero text beside the photo on wide screens, photo under on phones, caption links to the artist, photo loads (`e2e/sizing.spec.ts`).
- [x] F-02.R9: section order; the margin title stays in view while its section scrolls; «بیشتر ببینید» → `/search` (`e2e/sizing.spec.ts`); makers and covers (`src/api/showcase.test.ts`).
- [x] F-02.R1a, R12: makers are verified, photographed, with one sentence of their story (`src/api/showcase.test.ts`).
- [x] F-02.R13: number only on request, errors keep input, success (`e2e/wish.spec.ts`); validation (`src/features/wish/validate.test.ts`); five-a-day cap (`src/api/wishes.test.ts`).
- [ ] F-02.R1b: search box focus line (screenshot check only).
- [ ] F-02.R2: occasions and types share one row (not covered by a test).
- [x] F-02.R2: occasion chips open occasion pages (`e2e/occasions.spec.ts` «the /shop occasion chips open occasion pages», `e2e/work.spec.ts` F-05.UC1).
- [x] F-02.R3: card unit tests — inline badge icon only when verified, bidi, long names, no city (`src/components/ProductCard/ProductCard.test.tsx`); long names stay in the card at 320px and the verified icon follows the name (`e2e/layout.spec.ts`).
- [ ] F-02.R12: the artist line is a different maker from the hero (not covered by a test).
- [x] F-02.R4: switch link e2e (`e2e/landings.spec.ts`, UC-0b).
- [x] F-02.R5: centred content and phone header on one row (`e2e/sizing.spec.ts`); no horizontal scroll at 320–1280px (`e2e/layout.spec.ts`).
- [x] F-02.R6, R7: renamed and switched-off occasions and the featured work show on `/shop` (`e2e/team-curation.spec.ts`); recent works from real data (`src/api/catalog.test.ts`).
- [x] F-02.UC1: search from `/shop` lands on results (`e2e/search.spec.ts`).
- [x] `/shop` has no axe violations (`e2e/a11y.spec.ts`).

## 7. Copy keys
`home.hero.title`, `home.hero.buyerVerse`, `home.hero.buyerPoet`, `home.hero.search`, `home.hero.searchPlaceholder`, `home.hero.occasionsLabel`, `home.hero.spacesLabel`, `home.hero.startSelling`, `home.strip`, `home.hands`, `home.more`, `home.fullStory`, `home.sections.*`, `wish.wish.*`, `wish.phone`, `wish.addPhone`, `wish.phoneHint`, `wish.send`, `wish.limited`, `wish.errors.*`, `home.switchToSell`, `common.badge`, `common.metaSeparator`, `common.listSeparator`, `common.toman`.

## 8. References
- Product Spec §A.2 · Brand Spec §3, §5, §8, §8.1 (`/shop` row), §12 (kit screen «خرید»).
- Code: `src/app/shop/page.tsx`, `src/features/shop/ShopHeroBlock.tsx` (`ShopHeroBlock`), `src/components/LandingHero/`, `src/components/ResultsGrid/` (`fill`), `src/components/VerifiedBadge/`, `src/components/ArtistLine/`, `src/components/SideBand/`, `src/components/SearchBar/`, `src/components/Section/`, `src/components/OccasionTiles/`, `src/components/CategoryTiles/`, `src/features/shop/LandingSections.tsx`, `src/features/wish/`, `src/api/showcase.ts`, `src/api/wishes.ts`, `src/components/LinkChips/`, `src/features/shop/ShopChips.tsx`, `src/components/ProductCard/`, `src/api/works.ts` (`listRecentWorks`), `src/api/taxonomy.ts`.

## 9. Open questions
- None.

## 10. Decisions and implementation notes
- How "recent" is chosen (was open): team-featured works first, then newest published (F-18.R6). (changed 2026-12-27: six cards, `listRecentWorks(6)`, was four.)
- The strip reads real listings from Postgres; the Phase 1 fixtures are gone.
- Phase 8 (2026-12-26): the scroll cue (`ScrollCue`) was removed with the full-window first screen. Category covers use a stable hashed order (`md5(id)`) so they rarely repeat the fresh-works photos.
- 2026-12-27: each data section streams in its own `Suspense` with a fixed-height `aria-busy` placeholder; the hero and its chips stream separately.
