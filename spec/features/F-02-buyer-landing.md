# F-02 Buyer landing

**Status:** built · **Phase:** 1 · **Depends on:** F-01 · **Used by:** F-04, F-05, F-06

## 1. Summary
The buyer's home at `/shop`: one search field, shortcuts by occasion and by type of work, and new pieces from the workshops. Everything a buyer needs to start looking, nothing else.

## 2. Definitions
- **occasion** — a seasonal reason to buy (یلدا، نوروز، هدیه); admin-editable (see F-19).
- **type of work** — a broad kind of item (دکور خانه، زیورآلات، ظرف و آشپزخانه); see F-05.
- **shortcut chip** — a chip that links to search results for its occasion or type.
- **strip** — the «تازه از کارگاه‌ها» row of product cards.

## 3. Users and entry points
- Buyers, from the buyer door (F-01), the switch link on F-03, or `/shop` directly.

## 4. Requirements
- **F-02.R1** Hero: the buyer verse as headline (same verse as its door), then the search field as the only primary action (`seal`).
- **F-02.R1a** (owner, 2026-12-26) The first screen holds only the hero (verse, search, occasion and type chips); the works start below the fold. A round arrow at the bottom centre bobs gently (still under reduced motion) and glides to the works (`e2e/sizing.spec.ts`).
- **F-02.R2** Two labelled chip groups: «مناسبت‌ها» (occasions) and «نوع کار» (types); each chip links to the results filtered by that occasion or category: `/search?occasion=<slug>` / `/search?category=<slug>` (F-05).
- **F-02.R3** The strip shows recent works with photo, title, maker name · city, verified badge when verified (F-13), and price in Toman.
- **F-02.R4** The header has the switch link «هنرمند هستید؟ فروش در دستینه» to `/go/sell`.
- **F-02.R5** Hero, strip and header share one content edge; no horizontal scroll from 320px.

## 5. Use cases
- **F-02.UC1** Given a buyer on `/shop`, When they type a query and submit, Then they go to `/search?q=…`.
- **F-02.UC2** Given a buyer on `/shop`, When they tap «یلدا», Then they go to the Yalda results.

## 6. Acceptance criteria
- [x] F-02.R1: exactly one `seal` primary and no `indigo` primary (e2e).
- [x] F-02.R3: card unit tests (badge, bidi, long names).
- [x] F-02.R4: UC0b switch e2e.
- [x] F-02.R5: sizing and layout e2e.
- [ ] F-02.R3: strip reads real listings (Phase 2, F-04/F-06 data) instead of fixtures.

## 7. Copy keys
`home.hero.*` (search, occasions, spaces), `home.strip`, `home.switchToSell`, `common.badge`, `common.toman`.

## 8. References
- Product Spec §A.2 · Brand Spec §3, §5 · Code: `src/app/shop/page.tsx`, `src/components/ShopHero/`, `src/components/ListingStrip/`, `src/fixtures/listings.ts`.

## 9. Open questions
- How "recent" is chosen once real data exists (newest published vs. curated) — see F-18.
