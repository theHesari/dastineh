# F-05 Browse and filters

**Status:** planned · **Phase:** 2 · **Depends on:** F-02 · **Used by:** F-06, F-19

## 1. Summary
Browsing the catalog without typing: by occasion (یلدا، نوروز، هدیه) and by type of work or category, narrowed with filters for price range and category at minimum. It serves buyers who know the reason or the kind of thing, not the word.

## 2. Definitions
- **occasion** — as F-02/occasion; seasonal and admin-editable (F-18).
- **type of work** — as F-02/type of work (Product Spec calls it "space").
- **category** — the category an artist picks for each work (F-11).
- **filter** — a narrowing control on a browse list: price range and category at minimum.
- **browse list** — the grid of works for one occasion, type or category.

## 3. Users and entry points
- Buyers, from the F-02 chips (see open questions), next-step links on the F-04 zero-result state, and links on product pages (F-06).

## 4. Requirements
- **F-05.R1** Buyers MUST be able to browse works by occasion, by type of work and by category.
- **F-05.R2** A browse list MUST offer at least a price range filter and a category filter.
- **F-05.R3** A browse list MUST include only published works (Technical Spec §6.1).
- **F-05.R4** Cards MUST show photo, title, price in Toman with Persian digits, maker's name, and the verified badge when verified (F-13); each links to `/works/[id]` (F-06).
- **F-05.R5** The grid MUST be 2 columns on phones and 3–4 on desktop, never dense (Brand Spec §8).
- **F-05.R6** An empty list (including after filtering) MUST suggest a next step: other occasions or related categories (Product Spec §B.6).
- **F-05.R7** No ads and no paid placement (Principles 3; Technical Spec §6.3).
- **F-05.R8** Occasions shown MUST come from the admin-edited list (F-18), not be hard-coded.
- **F-05.R9** Filter controls MUST be keyboard reachable with visible focus, ≥ 44×44px, and selected state not shown by color alone (Technical Spec §2).
- **F-05.R10** Price range input MUST accept and show Persian digits and Toman (Technical Spec §1.4).

## 5. Use cases
- **F-05.UC1 (was UC-1)** Given a buyer lands on the homepage in Azar, When they tap «یلدا», Then they see handmade items tagged for Yalda, each with price and maker, and can add one to the cart in at most 3 taps from the homepage.
- **F-05.UC2** Given a buyer browsing «زیورآلات», When they set a maximum price, Then only works at or below that price remain.
- **F-05.UC3** Given filters that match nothing, When the list updates, Then the buyer sees next-step links instead of an empty grid.

## 6. Acceptance criteria
- [ ] F-05.R1: occasion, type and category lists each render published works (e2e).
- [ ] F-05.R2, UC2: price and category filters narrow the list (api + e2e).
- [ ] F-05.R3: unpublished works never listed (api test).
- [ ] F-05.R5: grid columns at 390 / 1280px; no horizontal scroll from 320px (e2e).
- [ ] F-05.R6, UC3: empty list shows ≥ 1 next-step link (e2e).
- [ ] F-05.UC1: homepage → «یلدا» → card → «افزودن به سبد» in ≤ 3 taps (e2e).
- [ ] F-05.R9: axe clean; keyboard walk through filters (e2e).

## 7. Copy keys
`home.hero.occasionsLabel`, `home.hero.occasions`, `home.hero.spacesLabel`, `home.hero.spaces`, `common.badge`, `common.toman`, `common.buttons.addToCart`. New copy needed (translation-quality review): filter labels, price-range labels, clear-filters action, empty-list message.

## 8. References
- Product Spec §A.2.2, §B.2–§B.4, §B.6, UC-1 · Brand Spec §3 (occasion and type shortcuts), §8, §11 · Technical Spec §1.4, §2, §6.
- Code: `src/components/ChipGroup/` (toggle mode with `aria-pressed`), `src/components/ProductCard/`.

## 9. Open questions
Decided 2026-12-25 (implementer's calls, owner may change):
- Routes: one results page. `/search?q=` (text, F-04), `/search?occasion=<slug>`, `/search?category=<slug>`; params combine. F-02 chips link with `occasion` / `category`, not `q`.
- «نوع کار» and the artist's "category" are one list: fixed, owned by the Dastineh team (seeded; edited in F-18). Artists pick from it.
- Occasion tags: the artist may tick occasions when adding a work; the team can adjust them (F-18).
- Default order newest first; 24 works per page.
- No verified-only filter for now.

Still open:
- Relationship between occasion results here and occasion pages (F-19, after Phase 4).
