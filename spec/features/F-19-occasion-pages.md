# F-19 Occasion pages

**Status:** built (Phase 4); concept line art stands in until the illustrator's files arrive · **Phase:** 4 · **Depends on:** F-04, F-05, F-18 · **Used by:** F-02

## 1. Summary
A page for each active seasonal occasion (یلدا، نوروز، هدیه) at `/occasions/[slug]` that gathers the handmade works tagged for it. It combines three layers: a light line illustration, the occasion's own verse as hero, and real product photos. The Dastineh team renames, orders and switches occasions on or off as the seasons change (F-18).

## 2. Definitions
- **occasion** — see F-02/occasion; edited by the Dastineh team (F-18). Only active occasions have a page.
- **occasion page** — `/occasions/[slug]`, the page listing works tagged for one occasion.
- **seasonal verse** — the occasion's approved verse from Brand §4, used as the page's hero headline (`occasions.verses.<slug>`).
- **seasonal illustration** — a thin line drawing in `ink`/`stone` with at most one palette accent (pomegranate for Yalda, sabzeh for Nowruz, a gift box for gift); today concept art in `ink` with `seal` as the accent (`OccasionArt`).

## 3. Users and entry points
- Buyers, from the occasion chips on `/shop` (F-02), and from the occasion filter and empty-result suggestions in browse (F-05).

## 4. Requirements
- **F-19.R1** Each occasion page MUST show only published, handmade works tagged for that occasion, each with photo, price and maker (Product §B.1, §B.4); works hidden by the team are excluded (F-18.R13).
- **F-19.R2** Every occasion page hero MUST use its own verse from Brand §4 — Yalda: Hafez, ghazal 183; Nowruz: Saadi, ghazal 313; gift: Saadi, Golestan preface (opening beyt only each) — set as headline in `ink` with the poet beneath in `stone` (owner request, 2026-12-26). The poet lines read «حافظ، غزلیات», «سعدی، غزلیات», «سعدی، گلستان».
- **F-19.R3** Only verses listed in Brand §4 may be used, spelled as Ganjoor spells them. An occasion without one falls back to its name as a plain heading, and the verse is added to Brand §4 before the occasion goes live.
- **F-19.R4** The illustration MUST be the occasion's drawing in the owner's pick «دو رنگِ هر سمت» (DESIGN-SYSTEM §10): 2.25px `ink` lines over `seal` and `seal-tint` fills. It MUST NOT sit behind text or replace product photos. It is decorative (`aria-hidden`), counts as one of the page's accent moments, and sits beside the verse. (changed 2026-12-28: was a thin line drawing with one accent, then «چاپ دستی».)
- **F-19.R5** Product photos MUST be real photos of the works.
- **F-19.R6** Occasions are seasonal and editable by the Dastineh team (F-18).
- **F-19.R7** A buyer MUST be able to add a work to the cart in at most 3 taps from the buyer landing (Brand §11).
- **F-19.R8** An occasion with no works MUST suggest a next step (Product §B.6): «هنوز کاری برای این مناسبت نیست.» with chips to the other active occasions («مناسبت‌های دیگر»).
- **F-19.R9** No ads or paid placement among the works (Principle 3).
- **F-19.R10** An inactive or unknown occasion MUST show the not-found page (F-20) (changed 2026-12-27: and answer with HTTP status 404 — the request proxy checks that the subject exists before the page streams, `pageExists`, `src/api/exists.ts`; Technical §10.7.)
- **F-19.R11** The `/shop` occasion chips MUST link to `/occasions/[slug]`, using the team's current names and order; search keeps occasion as a filter (`/search?occasion=…`).
- **F-19.R12** The page MUST keep one `h1`: the occasion's name, visually hidden when the verse is the hero, visible when there is no verse.
- **F-19.R13** Occasion pages MUST pass axe with no violations and have no horizontal scroll from 320px; opening one from `/shop` MUST NOT reload the page.

## 5. Use cases
- **F-19.UC1** Given a buyer taps «یلدا» on `/shop`, Then the Yalda occasion page opens.
- **F-19.UC2** Given a buyer opens the Nowruz page, Then they see the line illustration, then the Nowruz verse with its poet as the hero, then the works. (changed 2026-12-26: the illustration sits above the verse, not below it.)
- **F-19.UC3** Given the team switches an occasion off, When a buyer opens its address, Then they see the not-found page.

## 6. Acceptance criteria
- [x] F-19.R1, UC1: Nowruz and Yalda pages list their tagged works (`e2e/occasions.spec.ts`; price and maker on cards: `src/components/ProductCard/ProductCard.test.tsx`).
- [x] F-19.R2–R3, UC2: verse text equals Brand §4 (`src/copy/copy.test.ts`); each page shows its own verse and poet (`e2e/occasions.spec.ts`).
- [x] F-19.R8, R10, UC3: empty occasion suggests other occasions; inactive occasion is not found (`e2e/occasions.spec.ts`).
- [ ] F-19.R10: the 404 status for an inactive or unknown occasion (not covered by a test).
- [x] F-19.R11: `/shop` chips open occasion pages (`e2e/occasions.spec.ts`, `e2e/no-reload.spec.ts`); renamed occasion shows on `/shop` (`e2e/team-curation.spec.ts`).
- [x] F-19.R13: axe clean on `/occasions/nowruz` and `/occasions/yalda` (`e2e/a11y.spec.ts`); no horizontal scroll on `/occasions/nowruz` (`e2e/layout.spec.ts`).
- [ ] F-19.R7, UC1: ≤ 3 taps from `/shop` to cart (e2e).
- [ ] F-19.R4: illustration never overlaps text (visual check).

## 7. Copy keys
`occasions.verses.yalda`, `occasions.verses.nowruz`, `occasions.verses.gift`, `occasions.empty`, `occasions.others`, `home.hero.occasionsLabel`. Occasion names come from the database (team-editable), not from copy.

## 8. References
- Product Spec §A.2.2, §B, UC-1 · Brand Spec §3 (occasion shortcuts), §4, §5, §8.1 (page spacing), §12 (prototypes), "Occasion pages (decided)", Open Questions · Plan "Later phases", Phases 2 and 4.
- Code: `src/app/occasions/[slug]/page.tsx`, `src/components/OccasionArt/`, `src/components/Verse/`, `src/copy/occasions.ts`, `src/api/taxonomy.ts`, `src/proxy.ts`, `src/api/exists.ts` (`pageExists`, 404 status).

## 9. Open questions
- Illustrator and illustration style sheet (Brand Spec open question).

## 10. Decisions and implementation notes (Phase 4)
- Route `/occasions/[slug]`; the `/shop` occasion chips link here, search filters stay filters. Inactive occasions show not-found.
- Phase 4 built the listing, verse and illustration together; there is no separate Phase 2 plain listing.
- هدیه is treated like the other occasions: on by default, and the team can switch it off (F-18).
- (changed 2026-12-26) Every occasion now has its own verse (Yalda: Hafez 183; gift: Saadi, Golestan preface), not Nowruz only; copy pinned in `src/copy/copy.test.ts`.
- Concept line art (pomegranate, sabzeh, gift box) in `ink` with `seal` as the single accent, 140px, until the illustrator's files arrive.
- (changed 2026-12-27) Occasion names always come from the database; there is no fixed list of names in copy.
