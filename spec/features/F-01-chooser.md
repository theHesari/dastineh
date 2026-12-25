# F-01 Chooser and remembered path

**Status:** built (redirect switched off for testing) · **Phase:** 1 · **Depends on:** — · **Used by:** F-02, F-03

## 1. Summary
The root page asks one thing — buy or sell — with two equal doors. Choosing a door opens that side's landing and remembers the choice, so returning visitors skip the chooser. It gives each visitor the "this is for me" moment within seconds.

## 2. Definitions
- **door** — one half of the chooser: a verse and one primary button leading to a landing.
- **path** — the side a visitor chose: `shop` (buyer) or `sell` (artist).
- **remembered path** — the path stored in the `dastineh_path` cookie.
- **switch link** — the header link on a landing that changes the path to the other side.

## 3. Users and entry points
- Any visitor at `/`. Doors link to `/go/shop` and `/go/sell`; switch links on F-02/F-03 use the same routes.

## 4. Requirements
- **F-01.R1** `/` MUST show two equal doors: buyer (Hafez verse, «کارها را ببینید», `seal` ghost button) and artist (Saadi verse, «فروش را شروع کنید», `indigo` ghost button). Side by side ≥ 760px; stacked buyer-first below.
- **F-01.R2** The doors MUST fill the screen height below the header.
- **F-01.R3** `/go/shop` and `/go/sell` MUST set `dastineh_path` (value `shop`|`sell`, Max-Age one year, SameSite=Lax, Path=/, Secure in production) and redirect 303 to the landing.
- **F-01.R4** `/go/<anything else>` MUST redirect to `/` without setting the cookie.
- **F-01.R5** When remembering is on, `/` MUST redirect 307 to the remembered landing; an invalid cookie value MUST show the chooser.
- **F-01.R6** Only `/` is redirected; `/shop` and `/sell` asked for directly MUST always render.
- **F-01.R7** Links to `/go/*` MUST NOT be prefetched.
- **F-01.R8** Remembering is switched on by `REMEMBER_PATH=on` (currently off for owner testing; MUST be on at launch).
- **F-01.R9** The chooser is the only screen with two primary buttons.

## 5. Use cases
- **F-01.UC1** Given a first-time visitor on `/`, When they tap the buyer door, Then they land on `/shop`, and (remembering on) their next visit to `/` lands on `/shop`.
- **F-01.UC2** Given a visitor remembered as buyer, When they tap the switch link, Then they land on `/sell`, and `/` now leads to `/sell`.
- **F-01.UC3** Given a remembered path, When they open the other landing directly, Then it renders.
- **F-01.UC4** Given a cookie `dastineh_path=admin`, When they open `/`, Then they see the chooser.

## 6. Acceptance criteria
- [x] F-01.R1, R9: one `seal` and one `indigo` primary on `/` (e2e).
- [x] F-01.R2: doors reach the viewport bottom at 390 / 768 / 1920px (e2e).
- [x] F-01.R3–R5: proxy and `/go` unit tests.
- [x] F-01.R6, UC1–UC4: `e2e/landings.spec.ts`.
- [x] F-01.R7: UC1/UC2 e2e fail if prefetch is turned back on.
- [ ] F-01.R8: switched on before launch.

## 7. Copy keys
`home.hero.buyerVerse`, `home.hero.buyerPoet`, `home.hero.artistVerse`, `home.hero.artistPoet`, `home.hero.title`, `home.chooser.buyerDoor`, `home.chooser.artistDoor`.

## 8. References
- Product Spec §A.1, §A.4 · Brand Spec §4, §5 rule 2, §8 · Technical Spec §9.
- Code: `src/app/page.tsx`, `src/components/ChooserDoors/`, `src/app/go/[path]/route.ts`, `src/proxy.ts`, `src/lib/path.ts`.
- Tests: `src/lib/path.test.ts`, `e2e/home.spec.ts`, `e2e/landings.spec.ts`, `e2e/sizing.spec.ts`.

## 9. Open questions
- When to switch remembering on (target: before launch).
