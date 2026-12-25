# F-03 Artist landing

**Status:** built · **Phase:** 1 · **Depends on:** F-01 · **Used by:** F-10, F-11

## 1. Summary
The artist's home at `/sell`: the artist verse, the three selling steps, one button to start, the reasons to sell on Dastineh and the fees in plain words — enough for an artist to decide in one glance.

## 2. Definitions
- **selling steps** — «صفحه‌تان را بسازید · کارتان را بگذارید · سفارش‌ها را همین‌جا بگیرید».
- **reasons** — the three points: no paid ads, optional verified badge (F-13), Dastineh-managed shipping (F-16).
- **fees** — joining and listing free; 15% commission only on a sale (F-17).

## 3. Users and entry points
- Artists, from the artist door (F-01), the switch link on F-02, or `/sell` directly.

## 4. Requirements
- **F-03.R1** Hero on an `indigo-tint` band: artist verse headline, the three steps, one primary «فروش را شروع کنید» (`indigo`) linking to sign-in (F-10).
- **F-03.R2** A «فروش در دستینه» section with the three reasons, one column on phones/tablets and three on wide screens (never 2 + 1).
- **F-03.R3** A fees box stating the facts exactly as F-17 defines them.
- **F-03.R4** Header switch link «خرید از دستینه» to `/go/shop`.
- **F-03.R5** Never promise orders or income.

## 5. Use cases
- **F-03.UC1** Given an artist on `/sell`, When they tap «فروش را شروع کنید», Then they reach sign-in (F-10).

## 6. Acceptance criteria
- [x] F-03.R1: one `indigo` primary, no `seal` primary (e2e).
- [x] F-03.R2: reasons layout e2e; F-03.R3: fee text e2e.
- [ ] F-03.UC1: lands on a working sign-in (Phase 3).

## 7. Copy keys
`home.hero.artistVerse`, `home.hero.steps`, `home.hero.startSelling`, `sell.*`.

## 8. References
- Product Spec §A.3 · Brand Spec §3–§5 · Code: `src/app/sell/page.tsx`, `src/components/SellPitch/` · Tests: `e2e/landings.spec.ts`, `e2e/sizing.spec.ts`.

## 9. Open questions
- Add short artist stories or sample shop pages once real artists exist?
