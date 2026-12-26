# F-03 Artist landing

**Status:** built · **Phase:** 1 · **Depends on:** F-01 · **Used by:** F-10, F-11

## 1. Summary
The artist's home at `/sell`: the artist verse with the same white air as `/shop`, one button to start, the seller process as a flow, the reasons to sell on Dastineh, and the terms and policies (plans, shipping, settlement, returns) — enough for an artist to decide in one glance.

## 2. Definitions
- **process** — three steps with icons (no numbers): «صفحه‌تان را بسازید» → «کارتان را بگذارید» → «بررسی خودکار» (AI check, tagged «به‌زودی» until built), then two outcomes: «انتشار» or «بررسی تیم دستینه».
- **reasons** — the three points: no paid ads, optional verified badge (F-13), Dastineh-managed shipping (F-16).
- **terms** — the two plans and the shipping, settlement, returns and review policies (F-17).

## 3. Users and entry points
- Artists, from the artist door (F-01), the switch link on F-02, or `/sell` directly.

## 4. Requirements
- **F-03.R1** White hero like `/shop` (verse starts below 40% of the viewport): artist verse headline and one primary «فروش را شروع کنید» (`indigo`) linking to sign-in (F-10).
- **F-03.R1a** The process as a list of steps with icons and the two outcomes; the not-yet-built AI check is marked «به‌زودی». The first step names the story step: «نام، شماره‌ی موبایل و چند جمله درباره‌ی هنرتان.» (F-11.R14).
- **F-03.R2** A «فروش در دستینه» section with the three reasons, one column on phones/tablets and three on wide screens (never 2 + 1).
- **F-03.R3** A «قوانین و شرایط» section: the two plans exactly as F-17 defines them, then shipping, settlement, returns, publishing and review.
- **F-03.R4** Header switch link «خرید از دستینه» to `/go/shop`.
- **F-03.R5** Never promise orders or income.

## 5. Use cases
- **F-03.UC1** Given an artist on `/sell`, When they tap «فروش را شروع کنید», Then they reach sign-in (F-10).

## 6. Acceptance criteria
- [x] F-03.R1: one `indigo` primary, no `seal` primary (e2e).
- [x] F-03.R2: reasons layout e2e; F-03.R1a, R3: process and terms e2e (`e2e/landings.spec.ts`); R1: hero air (`e2e/sizing.spec.ts`).
- [ ] F-03.UC1: lands on a working sign-in (Phase 3).

## 7. Copy keys
`home.hero.artistVerse`, `home.hero.startSelling`, `sell.process.*`, `sell.terms.*`, `sell.why`.

## 8. References
- Product Spec §A.3 · Brand Spec §3–§5 · Code: `src/app/sell/page.tsx`, `src/components/{SellPitch,SellProcess,SellTerms}/` · Tests: `e2e/landings.spec.ts`, `e2e/sizing.spec.ts`.

## 9. Open questions
- Add short artist stories or sample shop pages once real artists exist?
