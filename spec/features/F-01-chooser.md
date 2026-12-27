# F-01 Chooser and remembered path

**Status:** built (remembered-path redirect off until `REMEMBER_PATH=on`; MUST be on at launch) · **Phase:** 1 · **Depends on:** — · **Used by:** F-02, F-03

## 1. Summary
The root page asks one thing — buy or sell — with two equal, quiet doors. Choosing a door opens that side's landing and remembers the choice, so returning visitors skip the chooser. It gives each visitor the "this is for me" moment within seconds.

## 2. Definitions
- **door** — one half of the chooser: a verse and one ghost button leading to a landing.
- **path** — the side a visitor chose: `shop` (buyer) or `sell` (artist).
- **remembered path** — the path stored in the `dastineh_path` cookie.
- **switch link** — the header link on a landing that changes the path to the other side.

## 3. Users and entry points
- Any visitor at `/`. Doors link to `/go/shop` and `/go/sell`; switch links on F-02/F-03 (and on `/search`, `/occasions/[slug]`) use the same routes.

## 4. Requirements
- **F-01.R1** `/` MUST show two equal doors: buyer (Hafez verse, «کارها را ببینید», `ghost` button in seal text, on `paper`) and artist (Saadi verse, «فروش را شروع کنید», `ghostArtist` button in indigo text, on `indigo-tint`). Side by side ≥ 760px; stacked buyer-first below. Verses at H3 size, quieter than other heroes (layout: Brand Spec §8.1, chooser row). (changed 2026-12-26: owner asked for a quieter chooser; doors became ghost buttons.)
- **F-01.R2** The doors MUST fill the screen height below the header.
- **F-01.R3** `/go/shop` and `/go/sell` MUST set `dastineh_path` (value `shop`|`sell`, Max-Age one year, SameSite=Lax, Path=/, Secure in production) and redirect 303 to the landing.
- **F-01.R4** `/go/<anything else>` MUST redirect 303 to `/` without setting the cookie.
- **F-01.R5** When remembering is on, `/` MUST redirect 307 to the remembered landing (`src/proxy.ts`); a missing or invalid cookie value MUST show the chooser.
- **F-01.R6** Only `/` is redirected to a landing; `/shop` and `/sell` asked for directly MUST always render. The proxy runs on every page (matcher excludes `_next/`, `media/`, `samples/`, `illustrations/`, `icon.svg`, `favicon.ico`); on the public port it also answers `/admin` and `/team` as not found (F-21.R1). (changed 2026-12-27: matcher was `/` plus `/team/*`; the team pages moved to the admin app.)
- **F-01.R7** Links to `/go/*` (doors and header switch links) MUST NOT be prefetched.
- **F-01.R8** Remembering is switched on by `REMEMBER_PATH=on` (currently off for owner testing; MUST be on at launch). The e2e server runs with it on.
- **F-01.R9** The chooser has no filled primary buttons: both doors are ghost buttons (Brand Spec §8 design update). (changed 2026-12-26: was "the only screen with two primary buttons"; the quieter chooser dropped the filled primaries.)
- **F-01.R10** The page has a visually hidden H1 («دستینه، کار دست، با امضای سازنده‌اش»); the header shows the seal (no written name) with the cart and account links, and no switch link. (changed 2026-12-27: named the cart and account links the header always carries.)
- **F-01.R11** Both doors MUST be reachable by keyboard with a visible focus outline; the door icon turns on hover.
- **F-01.R12** (Phase 8) Each door opens with a small line drawing (112px, decorative, `aria-hidden`) in the occasion-art hand (Brand §9): buyer — a glazed jar with a seal-red tag; artist — a pot rising on the wheel with indigo lines of motion (`DoorArt`).

## 5. Use cases
- **F-01.UC1** Given a first-time visitor on `/`, When they tap the buyer door, Then they land on `/shop`, and (remembering on) their next visit to `/` lands on `/shop`.
- **F-01.UC2** Given a visitor remembered as buyer, When they tap the switch link, Then they land on `/sell`, and `/` now leads to `/sell`.
- **F-01.UC3** Given a remembered path, When they open the other landing directly, Then it renders.
- **F-01.UC4** Given a cookie `dastineh_path=admin`, When they open `/`, Then they see the chooser.

## 6. Acceptance criteria
- [ ] F-01.R12: door drawings (visual check).
- [x] F-01.R1, R9: two ghost doors, no `primary` and no `artist` button on `/` (`e2e/home.spec.ts`, `e2e/landings.spec.ts`); both doors in view at 1280px and buyer first at 390px (`e2e/home.spec.ts`).
- [x] F-01.R2: doors reach the viewport bottom at 390 / 768 / 1920px (`e2e/sizing.spec.ts`).
- [x] F-01.R3–R6: proxy and `/go` unit tests, incl. remembering off, `/admin` and `/team` not found on the public port, and the matcher skipping assets (`src/lib/path.test.ts`).
- [x] F-01.R6, UC1–UC4: `e2e/landings.spec.ts`.
- [x] F-01.R7: UC1/UC2 e2e fail if prefetch is turned back on (`e2e/landings.spec.ts`).
- [x] F-01.R10, R11: header shows the seal only; icon turns on hover; keyboard focus outline (`e2e/home.spec.ts`).
- [x] Chooser: no horizontal scroll from 320px and no axe violations (`e2e/layout.spec.ts`, `e2e/a11y.spec.ts`).
- [ ] F-01.R8: switched on before launch.

## 7. Copy keys
`home.hero.title`, `home.hero.buyerVerse`, `home.hero.buyerPoet`, `home.hero.artistVerse`, `home.hero.artistPoet`, `home.chooser.buyerDoor`, `home.chooser.artistDoor`.

## 8. References
- Product Spec §A.1, §A.4 · Brand Spec §4, §5 rule 2, §8, §8.1 (chooser row), §12 (kit screen «صفحه‌ی آغاز») · Technical Spec §9.
- Code: `src/app/page.tsx`, `src/components/ChooserDoors/`, `src/app/go/[path]/route.ts`, `src/proxy.ts`, `src/lib/path.ts`.
- Tests: `src/lib/path.test.ts`, `e2e/home.spec.ts`, `e2e/landings.spec.ts`, `e2e/sizing.spec.ts`, `e2e/layout.spec.ts`, `e2e/a11y.spec.ts`.

## 9. Open questions
- When to switch remembering on (target: before launch).

## 10. Decisions and implementation notes
- 2026-12-25: the redirect is gated by `REMEMBER_PATH=on` so the owner can test the chooser; the cookie is still set by `/go/*` while it is off.
- 2026-12-26: doors use ghost buttons (text + icon, no fill), so the chooser carries no filled primary; Brand Spec §5 rule 2's homepage exception is no longer needed by this page.
