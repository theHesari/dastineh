# F-03 Artist landing

**Status:** built (the automatic check in the process is shown as «به‌زودی»; not built) · **Phase:** 1 · **Depends on:** F-01 · **Used by:** F-10, F-11

## 1. Summary
The artist's home at `/sell`: the artist verse with the same white air as `/shop`, one button to start, the seller process as a flow, the reasons to sell on Dastineh, and the terms and policies (plans, shipping, settlement, returns, publishing) — enough for an artist to decide in one glance.

## 2. Definitions
- **process** — «از ثبت‌نام تا انتشار»: three steps with icons (no numbers): «صفحه‌تان را بسازید» → «کارتان را بگذارید» → «بررسی خودکار» (AI check, tagged «به‌زودی» until built), then a fork into two outcomes: «انتشار» or «بررسی تیم دستینه».
- **reasons** — «فروش در دستینه»: «بدون تبلیغ پولی», «دست‌ساز تأییدشده» (optional, F-13), «ارسال با دستینه» (F-16).
- **terms** — «قوانین و شرایط»: the two plans and the shipping, settlement, returns, and publishing-and-review policies (F-17).

## 3. Users and entry points
- Artists, from the artist door (F-01), the switch link on F-02, or `/sell` directly.

## 4. Requirements
- **F-03.R1** White hero like `/shop` (45% of the window as air before the verse; Brand Spec §8.1, `/sell` row): artist verse headline and one primary «فروش را شروع کنید» (`indigo`, variant `artist`) linking to `/sign-in?next=%2Fdashboard%2Fworks%2Fnew&side=artist` (F-10). A visually hidden H1 («دستینه، کار دست، با امضای سازنده‌اش»).
- **F-03.R1a** The process as a list of steps with icons and the two outcomes; the not-yet-built AI check is marked «به‌زودی». The first step names the story step: «نام، شماره‌ی موبایل و چند جمله درباره‌ی هنرتان.» (F-11.R14).
- **F-03.R2** A «فروش در دستینه» section with the three reasons, one column on phones/tablets and three from 900px (never 2 + 1).
- **F-03.R3** A «قوانین و شرایط» section: the two plans exactly as F-17 defines them — «استودیو» ۴۹۰٬۰۰۰ «تومان در ماه» + «کارمزد ۱۰٪ از هر فروش», «حرفه‌ای» ۱٬۴۹۰٬۰۰۰ «تومان در ماه» + «کارمزد ۴٪ از هر فروش», with the break-even note — then «ارسال», «تسویه» (monthly payout from the Dastineh wallet; the plan fee is taken from it), «مرجوعی» (7 days after delivery) and «انتشار و بررسی».
- **F-03.R4** Header switch link «خرید از دستینه» to `/go/shop`.
- **F-03.R5** Never promise orders or income.
- **F-03.R6** After sign-in from «فروش را شروع کنید», a new artist tells their story at `/dashboard/about` before the first-work screen (F-11.R14); sign-in opened this way shows the artist (`indigo`) primary.
- **F-03.R7** (owner, 2026-12-27) `/sell` mirrors `/shop` (F-02): the same `LandingHero` — the artist verse and the one indigo «فروش را شروع کنید» beside another verified maker's hands, credited and linked.
- **F-03.R8** The process, reasons and terms are margin sections (`Section`), read from the start.
- **F-03.R9** «هنرمندانی که اینجا می‌فروشند»: the same `ArtistLine` as F-02.R12, with a maker other than the hero, «داستان کامل» to their page.
- **F-03.R14** «سؤالی درباره‌ی فروش دارید؟» (`WishForm kind="question"`): the same inline box; the mobile number is required so the team can answer; stored with the buyers' requests and read at `/team/wishes` (F-18.R17).
- **F-03.R15** The last section invites buyers: the twin of F-02.R14 in `seal-tint`, the jar drawing, «دنبال کار دست‌ساز هستید؟» and a ghost «کارها را ببینید» to `/go/shop` (not prefetched).

## 5. Use cases
- **F-03.UC1** Given an artist on `/sell`, When they tap «فروش را شروع کنید», Then they reach sign-in (F-10), and after it the story step, then the first-work screen.

## 6. Acceptance criteria
- [x] F-03.R7–R9, R15: hero and section order (`e2e/sizing.spec.ts`); R14: the number is required (`e2e/wish.spec.ts`, `validate.test.ts`).
- [x] F-03.R1: one `indigo` primary, no `seal` primary (`e2e/landings.spec.ts`); verse at ≥ 45% of the window (`e2e/spacing.spec.ts`, `e2e/sizing.spec.ts`); centred at 390 / 768 / 1920px (`e2e/sizing.spec.ts`).
- [x] F-03.R1a, R3: process list with no numbers, two outcomes, plan names and policy headings (`e2e/landings.spec.ts`); two plans and the main policies in copy (`src/copy/copy.test.ts`).
- [x] F-03.R2: reasons never 2 + 1 at 768px (`e2e/sizing.spec.ts`).
- [x] F-03.R4: switch link e2e (`e2e/landings.spec.ts`, UC-0b).
- [x] F-03.UC1, R6: `/sell` → sign-in (artist side) → story → first-work screen (`e2e/onboarding.spec.ts`; also `e2e/no-reload.spec.ts`).
- [x] `/sell`: no horizontal scroll from 320px, no axe violations (`e2e/layout.spec.ts`, `e2e/a11y.spec.ts`).
- [ ] F-03.R5: no copy promises orders or income (review only; no test).

## 7. Copy keys
`home.hero.title`, `home.hero.artistVerse`, `home.hero.artistPoet`, `home.hero.startSelling`, `sell.switchToShop`, `sell.whyTitle`, `sell.why`, `sell.process.*`, `sell.terms.*`.

## 8. References
- Product Spec §A.3 · Brand Spec §3–§5, §8.1 (`/sell` row), §12 (kit screen «فروش») · F-17 (plans).
- Code: `src/app/sell/page.tsx`, `src/components/{SellPitch,SellProcess,SellTerms}/`, `src/copy/sell.ts`.
- Tests: `e2e/landings.spec.ts`, `e2e/sizing.spec.ts`, `e2e/spacing.spec.ts`, `e2e/onboarding.spec.ts`, `src/copy/copy.test.ts`.

## 9. Open questions
- Add short artist stories or sample shop pages once real artists exist?

## 10. Decisions and implementation notes
- 2026-12-26 (owner): the price box became the terms section, and the numbered steps became a process flow with the automatic check marked «به‌زودی».
- `home.hero.steps` in `src/copy/home.ts` is no longer read; its third step «سفارش‌ها را همین‌جا بگیرید» would sit close to R5 if reused.
