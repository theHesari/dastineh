# F-19 Occasion pages

**Status:** planned · **Phase:** 4 · **Depends on:** F-04, F-05, F-18 · **Used by:** F-02

## 1. Summary
A page for each seasonal occasion (یلدا، نوروز، هدیه) that gathers handmade works tagged for it. It combines three layers: the seasonal verse as hero, a light line illustration, and real product photos. The Dastineh team edits occasions as the seasons change.

## 2. Definitions
- **occasion** — see F-02/occasion; edited by the Dastineh team (F-18).
- **occasion page** — the page listing works tagged for one occasion.
- **seasonal verse** — an approved verse used as the occasion page's hero headline (Brand §4).
- **seasonal illustration** — a thin line drawing in `ink`/`stone` with at most one palette accent (e.g. a pomegranate for Yalda, sabzeh for Nowruz).

## 3. Users and entry points
- Buyers, from the occasion chips on `/shop` (F-02) and from browse (F-05).

## 4. Requirements
- **F-19.R1** Each occasion page MUST show only published, handmade works tagged for that occasion, each with photo, price and maker (Product §B.1, §B.4).
- **F-19.R2** Every occasion page hero MUST use its own verse from Brand §4 — Yalda: Hafez 183; Nowruz: Saadi, ghazal 313; gift: Saadi, Golestan preface (opening beyt only) — set as headline in `ink` with the poet beneath in `stone` (owner request, 2026-12-26).
- **F-19.R3** Only verses listed in Brand §4 may be used. An occasion without one falls back to its name as a plain heading, and the verse is added to Brand §4 before the occasion goes live.
- **F-19.R4** The illustration MUST be a thin line drawing in `ink`/`stone` with at most one palette accent; it MUST NOT sit behind text or replace product photos.
- **F-19.R5** Product photos MUST be real photos of the works.
- **F-19.R6** Occasions are seasonal and editable by the Dastineh team (F-18).
- **F-19.R7** A buyer MUST be able to add a work to the cart in at most 3 taps from the buyer landing (Brand §11).
- **F-19.R8** An occasion with no works MUST suggest a next step, e.g. other occasions or related categories (Product §B.6).
- **F-19.R9** No ads or paid placement among the works (Principle 3).

## 5. Use cases
- **F-19.UC1** Given a buyer taps «یلدا» on `/shop`, When occasion pages exist, Then they open the Yalda occasion page; until then the browse result of F-05.UC1 applies.
- **F-19.UC2** Given a buyer opens the Nowruz page, Then the hero shows the Nowruz verse and its poet, then the line illustration and the works.

## 6. Acceptance criteria
- [ ] F-19.R1, UC1: Yalda page lists only Yalda-tagged works with price and maker (e2e).
- [ ] F-19.R7, UC1: ≤ 3 taps from `/shop` to cart (e2e).
- [ ] F-19.R2–R3: verse text equals Brand §4 (copy test); no unapproved verse on any occasion page.
- [ ] F-19.R4: illustration never overlaps text (visual check).
- [ ] F-19.R8: empty occasion shows next steps (e2e).

## 7. Copy keys
`home.hero.occasionsLabel`, `home.hero.occasions`. New copy needed (translation-quality review): Nowruz verse and poet keys (verse approved in Brand Spec §4), page titles, empty-occasion message.

## 8. References
- Product Spec §A.2.2, §B, UC-1 · Brand Spec §3 (occasion shortcuts), §4, §5, "Occasion pages (decided)", Open Questions · Plan "Later phases", Phases 2 and 4.

## 9. Open questions
- Illustrator and illustration style sheet (Brand Spec open question).
- Route for occasion pages, and whether F-02's chips link here or to search (F-02.R2 currently links to `/search?q=…`).
- Plan Phase 2 already lists "occasion pages"; is Phase 2 a plain occasion listing with Phase 4 adding the verse and illustration?
- Is هدیه seasonal like the others, or always on?

## 10. Decisions and implementation notes (Phase 4)
- Route `/occasions/[slug]`; the `/shop` occasion chips link here, search filters stay filters. Inactive occasions show not-found.
- Hero: the approved verse (Nowruz only) or the occasion's name as a plain heading. Concept line art (pomegranate, sabzeh, gift) in `ink` with `seal` as the single accent, until the illustrator's files arrive.
