# Dastineh (دستینه) — Brand Specification

> The single source of truth for Dastineh's identity: idea, character, voice, poetry, color, logo, type and graphic elements.
> Design elements and components (next phase) MUST follow this document. Product scope: [Product Spec](PRODUCT-SPEC.md).

Status: draft v0.1 (approved direction) · Last updated: 2026-12-27

---

## 1. Core idea — امضا (the signature)

Every piece on Dastineh carries the name — and, where drawn, the signature — of the person who made it. The verified badge is separate: it says the Dastineh team has reviewed a sample of this artist's work and confirmed it is handmade. The signature is the brand's single idea; logo, badge, voice and photography all express it.

- **Brand line:** کار دست، با امضای سازنده‌اش — shown as a plain line beside the seal in the header (hidden on phones, §8), so first-time visitors understand the site before they read the verses.
- **Promise to buyers:** you will find it, and it is real.
- **Promise to artists:** you will be seen, and starting is easy.

## 2. Character

A **skilled craftsperson who is also a good friend**: warm, honest, quietly confident.

| Dastineh is          | Dastineh is not                 |
| -------------------- | ------------------------------- |
| warm, human          | loud, pushy (Basalam/Divar)     |
| honest, plain-spoken | cold, exclusive (concept store) |
| calm, uncluttered    | busy, ad-filled                 |
| respectful of craft  | precious or pretentious         |

## 3. Voice and copy

- Short sentences. One idea per sentence.
- Polite, conversational Persian; address users with **«شما»**.
- Plain words over clever ones. No jargon, no hype, no exclamation-mark marketing.
- Persian digits (۱۲۳) and Toman everywhere in the UI.
- Buttons: **imperative** for invitations and marketing CTAs («فروش را شروع کنید»), **verbal noun** for transactional actions («افزودن به سبد»، «انتشار»، «پرداخت»).
- Promise only what is true. Say artists will be **seen**, never that they will get orders or income.
- Use the Persian comma «،» and semicolon «؛»; ezafe after silent ه is written «‌ی» (صفحه‌ی هنرمند).

### Glossary (one word per concept)
| Concept | Use | Avoid |
|---|---|---|
| the maker | هنرمند (everywhere in the UI) | سازنده (reads as "manufacturer"), except inside the brand line |
| a listed item | کار, always with context: «کارهای من»، «کار تازه بگذارید» | اثر (too gallery-like), محصول (in the artist dashboard) |
| the person buying | خریدار; «مشتری» only when speaking to artists about *their* customers | — |
| the cart | «سبد خرید» in the header and page title, «سبد» on buttons | — |
| the platform team | «تیم دستینه» in user-facing copy | ادمین |
| verified badge | «دست‌ساز تأییدشده»; its explanation (below) is one tap away on product and artist pages. On product cards the badge is plain (no button inside a card link). | — |

### Reference copy

| Where                  | Copy                                                          |
| ---------------------- | ------------------------------------------------------------- |
| Buyer hero             | Verse headline (see §4), then the search field with placeholder «دنبال چه می‌گردید؟» |
| Buyer hero examples | placeholder may add an example: «دنبال چه می‌گردید؟ مثلاً کاسه‌ی سفالی» |
| Artist hero            | Verse headline (see §4), then «فروش را شروع کنید»; the seller process follows below the hero (changed 2026-12-26: owner request) |
| Selling process (`/sell`) | «از ثبت‌نام تا انتشار»: صفحه‌تان را بسازید → کارتان را بگذارید → بررسی خودکار («به‌زودی»), then «انتشار» or «بررسی تیم دستینه» (changed 2026-12-26: owner request; replaces «… · سفارش‌ها را همین‌جا بگیرید») |
| Selling reasons (`/sell`) | «فروش در دستینه»: بدون تبلیغ پولی · دست‌ساز تأییدشده · ارسال با دستینه (changed 2026-12-26: owner request; replaces the selling line) |
| Occasion shortcuts     | یلدا · نوروز · هدیه |
| Space / type shortcuts | دکور خانه · زیورآلات · ظرف و آشپزخانه |
| Verified badge         | دست‌ساز تأییدشده — explanation: «تیم دستینه نمونه‌ی کار این هنرمند را بررسی و دست‌ساز بودنش را تأیید کرده.» |
| First product CTA      | اولین کارتان را بگذارید |
| Report link            | این کار دست‌ساز نیست؟ گزارش بدهید |
| Search empty state     | برای «…» چیزی پیدا نکردیم. شاید این‌ها را بپسندید: |
| Review prompt          | از این کار بگویید: چه چیزش را دوست داشتید؟ چه چیزی بهتر می‌شد؟ |

## 4. Poetry — sparingly

Persian poetry gives Dastineh its cultural voice. It is seasoning, not the meal.

**Rules**

1. **At most one verse per section**, and most pages have none. The chooser's two halves may each carry one verse; no page carries more than two.
2. **Hero sections are where verses belong.** A verse replaces the slogan as the hero headline — never a cliché marketing sentence. The same verse never appears in two places — except that a chooser door's verse greets the visitor again as the hero of the landing behind that door, so the line carries through.
3. Never in transactional flows: sign-up forms, add-product, cart, checkout, payment, error messages, settings.
4. Never inside buttons, labels, or navigation.
5. Every verse MUST be checked word-for-word against [ganjoor.net](https://ganjoor.net) before it ships, and is written exactly as Ganjoor spells it (e.g. «چشمهٔ»), even where UI copy uses «‌ی». All verses in the table below were verified on Ganjoor (2026-12-25, 2026-12-26).
6. In hero sections, typeset as the headline (Display/H1 style, `ink`) with the poet's name beneath in `stone`. Everywhere else, typeset as a quiet accent (Verse style, `stone`).

**Approved verses and where they belong**
| Placement | Verse | Poet | Why |
|---|---|---|---|
| Chooser buyer half + `/shop` hero | دست از طلب ندارم تا کامِ من برآید | حافظ (غزل ۲۳۳) — first hemistich only; never add the second | Keep seeking — you will find it here |
| Chooser artist half + `/sell` hero | هنر چشمهٔ زاینده است و دولت پاینده | سعدی (گلستان، باب هفتم) | Craft is a lasting source of livelihood |
| About / "why no ads" | مشک آن است که ببوید، نه آن که عطار بگوید | سعدی (گلستان، باب هشتم) | Good work speaks for itself — no ads needed |
| Nowruz occasion page (seasonal) | برآمد باد صبح و بوی نوروز / به کام دوستان و بخت پیروز | سعدی (غزلیات، ۳۱۳) — opening beyt only | Seasonal warmth |
| Yalda occasion page | دوش وقتِ سَحَر، از غُصّه نجاتم دادند / واندر آن ظلمتِ شب، آبِ حیاتم دادند | حافظ (غزل ۱۸۳) — opening beyt only; verified 2026-12-26 | The long night gives way to dawn; Hafez is the poet of Yalda night (fāl-e Hafez) |
| Gift occasion page | به چه کار آیدت ز گل طبقی؟ / از گلستان من بِبَر ورقی | سعدی (گلستان، دیباچه); verified 2026-12-26 | A gift that lasts, not one that wilts — the case for handmade |

Every occasion page MUST carry its own verse from this table; a new occasion needs a verse added here before it goes live. Adding a verse outside this table requires updating this spec first.

## 5. Color palette

White space is the dominant "color". The accent is rare so it means something.

### Tokens

| Token         | Persian name | Hex       | Role                                                                |
| ------------- | ------------ | --------- | ------------------------------------------------------------------- |
| `paper`       | کاغذ         | `#FFFFFF` | Main background                                                     |
| `cream`       | کرم          | `#FAF6F0` | Section and card surfaces                                           |
| `sand`        | کاهگل        | `#EDE3D6` | Highlight surfaces, empty states                                    |
| `ink`         | مرکب         | `#1F1A17` | Body text, headings, icons                                          |
| `stone`       | سنگ          | `#6B625A` | Secondary text: captions, hints, meta                               |
| `dust`        | خاک          | `#8C837A` | Borders, dividers — **never text**                                  |
| `seal`        | مُهر         | `#A8362A` | Buyer-side primary action, the seal, links                          |
| `seal-dark`   | مهر تیره     | `#8A2B21` | Hover / pressed for `seal`                                          |
| `seal-tint`   | —            | `#F6E7E4` | Selected/soft background for `seal` content                         |
| `indigo`      | نیل          | `#2B3A67` | Artist-side primary action and accents                              |
| `indigo-dark` | نیل تیره | `#1F2B4F` | Hover / pressed for `indigo` |
| `indigo-tint` | —            | `#E8EBF3` | Soft background for artist-side content                             |
| `success`     | —            | `#2F6B3F` | Success text/icons (bg `#E8F1EA`)                                   |
| `warning`     | —            | `#8A5A00` | Warning text/icons (bg `#FBF1DE`)                                   |
| `error`       | انار         | `#9B2C5A` | Error text/icons (bg `#F7E8EE`) — deliberately distinct from `seal` |

### Verified contrast (WCAG 2.x)

| Foreground on background              | Ratio              | Allowed for                                      |
| ------------------------------------- | ------------------ | ------------------------------------------------ |
| ink on paper / cream / sand           | 17.2 / 16.0 / 13.6 | all text                                         |
| stone on paper / cream / sand         | 6.0 / 5.5 / 4.7    | all text                                         |
| seal on paper / cream / sand          | 6.5 / 6.0 / 5.1    | all text, links                                  |
| indigo on paper / cream / sand        | 11.0 / 10.2 / 8.7  | all text, artist-side links                      |
| paper on seal                         | 6.5                | button labels                                    |
| paper on seal-dark                    | 8.6                | button labels                                    |
| paper on indigo                       | 11.0               | button labels                                    |
| paper on indigo-dark                  | 13.8               | button labels                                    |
| paper on ink                          | 17.2               | all text (footer, reversed logo)                 |
| seal on seal-tint                     | 5.4                | all text                                         |
| ink / stone on seal-tint              | 14.3 / 5.0         | all text                                         |
| indigo on indigo-tint                 | 9.2                | all text                                         |
| ink / stone on indigo-tint            | 14.5 / 5.0         | all text                                         |
| success / warning / error on paper    | 6.4 / 5.9 / 7.2    | all text (inline messages)                       |
| success / warning / error on their bg | 5.5 / 5.3 / 6.1    | all text                                         |
| dust on paper / cream                 | 3.7 / 3.5          | **borders and non-text only**                    |
| stone on sand                         | 4.7                | component borders on sand (dust fails here: 2.9) |
| ink on seal                           | 2.6                | **forbidden**                                    |
| ink on indigo                         | 1.6                | **forbidden**                                    |

### Usage rules

1. **One `seal` primary button per screen.** Secondary actions use outline or text style.
2. **`seal` = buyer side, `indigo` = artist side.** The artist dashboard and seller flows use `indigo` as their primary color; never mix both as primaries on one screen.
   - **Single exception — the chooser (`/`):** two equal halves, buyer door (`seal`) and artist door (`indigo`), each with its own primary. Each landing has exactly one primary: `/shop` search (`seal`), `/sell` «فروش را شروع کنید» (`indigo`). Side by side on desktop; stacked on mobile, buyer half first. Below the hero, normal rules apply.
3. Text only in the combinations marked allowed above. New combinations need a measured ratio ≥ 4.5:1 (≥ 3:1 for text ≥ 24px or ≥ 19px bold) added to this table.
4. Focus indicator: 2px outline with 2px offset — `ink` on light surfaces (paper, cream, sand, tints), `paper` on dark surfaces (ink, indigo, seal).
5. Component borders (inputs, chips, cards) need ≥ 3:1 against their surface: `dust` on paper/cream, `stone` on sand. Purely decorative dividers are exempt.
6. Admin / curator screens use `ink` as their neutral primary.
7. Errors never rely on color alone: always icon + message.
8. Approximate surface proportion on any page: ~70% paper/cream, ~25% ink/stone content, ≤5% seal or indigo.

## 6. Logo

Two parts that can work together or apart.

### Wordmark — the signature

- «دستینه» written as one fluid, hand-drawn stroke, loosely inspired by _shekasteh_ but **readable at a glance**.
- Drawn by hand (not a font), then vectorised.
- Color: `ink` on light backgrounds, `paper` on `ink`/`indigo`.

### Seal — the stamp

- A small square stamp containing «د» in **square kufic (بنایی)** — itself a handmade brick-laying craft.
- Color: `seal` (or `paper` reversed out of `seal`).
- Uses: app icon, favicon, the header's home link (36px), and the **«دست‌ساز تأییدشده» verified badge** no longer uses the seal (changed 2026-12-27, F-13.R14: a rosette-tick icon, so the seal is not mistaken for the artist's mark). The notice pages carry a drawing instead of the seal (changed 2026-12-26: owner request; see Occasion pages, system-page drawings).

### Rules

- Lockup: seal to the right of the wordmark (RTL reading order), vertically centered.
- Clear space: at least the height of the seal's «د» on all sides.
- Minimum size: wordmark 80px wide on screen; seal 16px (favicon) / 24px (in UI).
- Don't: recolor outside the palette, add effects (shadow, gradient, glow), stretch, rotate, or set the wordmark in a font.

## 7. Typography

- **Typeface:** Vazirmatn (open-source, Persian-first) for all UI and content; digits in IBM Plex Sans Arabic (§8, 2026-12-26). The logo is lettering, not type.
- **Scale (mobile → desktop; `--text-*` in `src/tokens/tokens.css`)** (changed 2026-12-26: owner request, quieter semibold scale):

| Style   | Size      | Weight | Line height |
| ------- | --------- | ------ | ----------- |
| Display | 28 → 36px | 600    | 1.3         |
| H1      | 22 → 28px | 600    | 1.45        |
| H2      | 19 → 22px | 600    | 1.4         |
| H3      | 17 → 18px | 600    | 1.5         |
| Body    | 16px      | 400    | 1.8         |
| Small   | 14px      | 400    | 1.7         |
| Caption | 13px      | 400    | 1.6         |
| Verse   | 15px      | 400    | 2.0         |

- Body text never below 16px; nothing below 13px.
- Persian text gets generous line height (≥ 1.7 for body) for diacritics and readability.
- Line length: 45–75 characters for reading text.

## 8. Space and layout

White space is a primary design material.

- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Section spacing: 64px mobile, 96px desktop.
- Page gutter: 16px mobile, 32px from 900px; max content width 1200px (§8.1).
- Every page fills the screen height; the chooser's two doors fill everything below the header.
- One content edge: header, heroes and sections share the same container (max 1200px + gutter); color bands run full width behind it.
- Spacing rhythm (impeccable layout + polish pass, 2026-12-26): every inner page uses `.page-pad` — `--page-top` (64px phones, 128px wide) of air under the header and `--stack` (48px / 64px) between groups; tight gaps inside a group, generous between groups. Headings are semibold on a quieter scale (H1 22→28px). Secondary actions use ghost buttons. Text selection, caret and scrollbars use the palette.
- Design update (owner, 2026-12-26):
  - Header shows the seal only (home link), not the full logo.
  - Ghost button: text + icon, no border or fill, the icon turns 45° on hover; seal text for buyers, indigo for artists. The chooser doors use it (no filled primaries on the chooser) with smaller type and more white space.
  - Product lists read from the right (start-aligned text); on cards the verified badge is the rosette-tick icon inline after the maker's name, never on the photo (changed 2026-12-27, F-13.R7: the photo-corner badge is gone); product and artist pages show the icon with its words.
  - Digits use IBM Plex Sans Arabic (digit code points only, `Dastineh Digits`); text stays Vazirmatn.
  - `/shop` hero (`LandingHero`) starts at `--page-top`: verse, search and one chip row beside a maker's photo, followed by landing sections (F-02.R9). (changed 2026-12-26, Phase 8: was half a page of white space before the verse; changed 2026-12-27: the arch shelf was declined and removed.)
  - Product page follows Trouva's framework: photo 7fr │ details 5fr side by side from 900px, both sticky so the shorter column stays still while the longer scrolls; stacked on phones (§8.1).
- Content is centered on the page's center line, like the chooser (owner request, 2026-12-25): headings, heroes, chips, filters, card grids (centered columns, so short rows sit in the middle). The product page, landing sections, the account page and the admin app are start-aligned (changed 2026-12-27: the product page is two columns, 7fr │ 5fr, not one centred column). Form fields and cart lines stay start-aligned for reading, inside a centered block.
- Phone header stays one row: brand line hidden, cart and sign-in as icons with hidden labels.
- Product grids: 2 columns mobile, 3–4 desktop — never dense.
- One primary action per screen, placed where the eye ends (RTL: bottom/left on forms per platform convention, full-width on mobile).

### 8.1 Page spacing (binding, 2026-12-26)

Every value below is a token from `src/tokens/tokens.css`; the UI kit (§12) and the app use the same tokens. Phone = under 600px, wide = 900px and up (in between, phone values unless stated). A layout change updates this table, the kit screen and the code in the same change; `e2e/spacing.spec.ts` checks the starred (★) rows.

| Token / rule | Phone | Wide |
|---|---|---|
| Header height `--header-h` (incl. its 1px rule) | 69px | 69px |
| Gutter `--gutter` | 16px | 32px |
| Content width `--max` | — | 1200px |
| Air under the header on inner pages `--page-top` ★ | 64px | 128px |
| Between groups on a page `--stack` | 48px | 64px |
| Around a section `--section` | 64px | 96px |
| Inside a group (label → field, title → text) | 4–8px | 4–8px |
| Between fields in a form | 24px | 24px |

| Page (route) | Layout |
|---|---|
| Chooser `/` | Two doors fill the screen below the header ★; each: verse (H3 size) → ghost button, 24px apart; 96px air top and bottom on wide screens. |
| Buyer landing `/shop` | Hero (`LandingHero`): `--page-top` ★, text 6fr │ photo 5fr with 64px between (wide; photo 4:5, caption 13px), stacked on phones (photo 4:3); verse → search (max 560px) → chip row, 32px apart; 48px under. Then margin sections (`Section`): title column 3fr │ content 9fr, 64px between, title sticky 32px from the top with a 2px `ink` rule above it; `--section` above each; 32px from content to «بیشتر ببینید». Fresh works: three equal columns. Artist line: quote at H1 size, 26ch, 48px air to the caption. Request box max 560px. Band: `--section` above, 64px padding. |
| Artist landing `/sell` | Same as `/shop` (F-03.R7–R9): `LandingHero` with the indigo action, then margin sections — process (three 56px icons, a dashed rule, two outcomes), reasons (three columns), terms (two plan cards, label 12rem │ text rows), the artist line, the question box — and the `seal-tint` buyer band. |
| Search `/search` | `--page-top` ★, centred column (`.page-center`), `--stack` between groups: search box (`SearchBar`, max 640px, 56px tall, pill, clearable) → filters (`FilterBar`: chip rows max 760px, 16px apart; price fields 8rem, 44px) → result count (caption) → `ResultsGrid` (2 columns on phones; from 640px columns 180–264px, centred) → `Pager`. While new results load the old ones dim to 55% (no blank state). Empty: `EmptyState` with occasion chips. |
| Occasion `/occasions/[slug]` | `--page-top` ★, centred column, `--stack` between: `OccasionArt` (140px line drawing) → verse (H1 size, line-height 1.6) or the name as H1 → `ResultsGrid`; empty: `EmptyState` with chips to the other occasions. |
| Product `/works/[id]` | `--page-top` ★; photo 7fr │ details 5fr with 64px between (wide), both sticky; details max 480px, groups 32px apart; stacked on phones with 48px between. |
| Artist page `/artists/[id]` | `--page-top` ★; centred head (112px photo, name, craft · city, badge), the story (max 60ch, line-height 2), then works; each block separated by `--stack` and a rule. |
| Basket `/cart` | `--page-top` ★; one list (max 800px), 24px row padding, 72px photo; summary row under it. |
| Checkout `/checkout` | `--page-top` ★; address 3fr │ order card 2fr (max 960px, `--stack` between), card sticky, 24px padding. |
| Account `/dashboard` («حساب من») | `AccountHead`: `--page-top` above, 32px under, 72px photo (12px corners; `cream` icon box when none), name (H1) and craft · city with the badge, actions at the inline end (phones: the primary full-width, the page link and «خروج» sharing the next row), a 1px rule under. Then margin sections (`Section`, as on `/shop`): artist — works (three equal columns, `ResultsGrid fill`), story, verification, «طرح من» (`PlanPicker`: two plan cards side by side from 640px, one column on phones, 16px apart, 24px padding, `dust` border and card radius; the current one `cream` with a `sand` border and an `indigo` check, the other an `indigo` outline button; a `stone` note under them), «سفارش‌های من» (if any), orders and earnings (a four-figure `Ledger` and the wallet note); buyer — «سفارش‌های من» (if any), basket, then the `indigo-tint` band to `/go/sell` (`SideBand`, 64px padding). `OrderList` rows: 16px padding, `sand` rule, total and a status pill (third 9rem column from 640px). |
| Admin `/admin/*` (F-21) | `AdminShell`: phones — a `cream` top bar (brand, a horizontally scrolling nav of 44px links) over the work area; from 900px a 240px sticky `cream` side column (brand, nav, sign-out) with a 1px rule. Work area: 32px padding on phones (16px gutter at the sides), 48px from 900px, 64px under; groups 48px apart. Overview: title and period switch (segmented, 40px) → `Ledger` (2 columns; 6 from 1100px) → action list │ weekly chart (`WeekChart`) side by side from 1100px (5fr │ 7fr, 64px) → activity. Lists: search box (max 420px, 48px pill) → `DataTable` (small text, 12px cells, sortable headers 44px, scrolls sideways when narrow), status pills, text-button actions. Tables scroll inside a box at most 70vh high with a sticky `paper` header row (1px `sand` rule under it); long lists end in `AdminPager` (previous · «صفحه‌ی p از n» in `stone` · next, 44px links, spread across the width); CSV export buttons (outline, 12px apart) sit in a row above the table at the inline end. Queues with two views («پیام‌ها» open/closed, the activity-log kinds) use pill chips (40px, `dust` border; the current one filled `ink` with `paper` text). Ink and paper only; `seal` only in the brand mark. |
| Admin detail pages `/admin/orders/[id]`, `/admin/artists/[id]`, `/admin/users/[id]` (F-21.R13–R15) | Same work area: a back link (44px, `stone`, back icon) → title row (H1 with the status pill and next moves, or the links and team button, at the end) → facts as label 9rem │ value rows with a `sand` rule → (artist) a four-figure `Ledger` → sections with H2: tables in the 70vh scroll box, histories as a timeline (date 9rem │ what │ who in `stone`, `sand` rules). Team `/admin/team`: members table, then the add-by-mobile form (field and outline button inline, max 560px). |
| Forms (`/sign-in`, `/dashboard/about`, `/dashboard/works/new`) | `--page-top` ★; one column max 560px, fields 24px apart, primary centred. |
| System pages (404, error, payment unavailable) | `--page-top` ★; drawing → title → text → actions, 16px apart. |

## 9. Graphic elements

- **Signature stroke:** the tail of the wordmark's stroke, used as a thin divider or underline accent — sparingly.
- **Seal:** the brand mark (header home link, favicon). The verified badge is a rosette-tick icon, not the seal (F-13.R14).
- **Icons:** thin (1.5px) rounded line icons, `ink` or `stone`; filled only for selected state.
- **Corners:** 8px for inputs and buttons, 12px for cards. Soft, not bubbly.
- **Shadows:** none or one very soft elevation for overlays; prefer borders in `dust`.
- **No:** gradients, glows, emoji in UI labels, decorative patterns behind text, tile patterns as ornament (tried in Phase 8 and declined by the owner).
- **Margin section** (owner's pick 2026-12-27): landing section titles sit in the start margin, above a 2px `ink` rule, and stay in view while the section scrolls (wide screens); content ends with «بیشتر ببینید» when there is more. Arch frames were tried and declined.
- **Line drawings** (`OccasionArt`, `DoorArt`): 1.5px `ink` strokes, rounded caps, one accent colour (`seal` buyer, `indigo` artist); decorative (`aria-hidden`).
- **Motion** (Phase 8; tokens `--ease-out` cubic-bezier(0.16, 1, 0.3, 1), `--t-quick` 0.2s, `--t-calm` 0.7s): photos zoom to 106% on hover/focus (`--t-calm`); colours and borders ease in `--t-quick`; tiles lift 3px; opening a work is the one animated page change — its photo grows from the card while the results fade, then the details rise (F-06.R16); filters change results in place without motion (F-05.R15). Nothing bounces, nothing loops, no motion on load. `prefers-reduced-motion` turns all of it off.
- **Text fields and selects** (owner, 2026-12-26; `src/app/controls.css`): 48px tall, 1px `dust` border, 8px corners. On focus the border itself becomes a 2px `ink` line — no outline floating off the box, no glow. Buttons, chips and links keep the 2px outline ring with 2px offset.
- **Select:** the same box as a text field, with a thin 1.5px chevron at the inline end (left in RTL); the placeholder option in `stone`. Where the browser allows styling the open list (`appearance: base-select`, Chromium), it is a `paper` card with a `dust` border, 12px corners, the overlay shadow, 44px rows, `cream` on hover and `seal-tint` for the chosen row. Other browsers show their own list.

## 10. Photography

- Natural light, plain or neutral backgrounds, lots of space around the object.
- Sometimes the maker's hands at work — the human behind the signature.
- Honest color; no heavy filters.
- Guidance for artists: a short, illustrated photo tip set (shown only when uploading, never as a required step).

## 11. Simplicity rule (brand-level)

Every journey is as short as it can be. One goal and one primary action per screen; ask only for what is needed right now; buyers can add an item to the cart in ≤ 3 taps from the homepage; artists publish a first product without any tutorial.

---

## 12. Prototypes (UI kit)

`ui-kit/` is the prototype of the built site, not a separate design: it uses the same tokens (`ui-kit/css/tokens.css` = `src/tokens/tokens.css`), the same copy and sample data, and one screen per built page. Each kit screen is named after the component that builds it.

| Kit screen (frame label) | Route | Built by |
|---|---|---|
| صفحه‌ی آغاز (desktop) | `/` | `ChooserDoors`, `DoorArt` |
| خرید (desktop, phone) | `/shop` | `ShopHeroBlock` → `LandingHero`, `SearchBar`, `ShopChips`; `LandingSections` → `Section`, `ResultsGrid`, `OccasionTiles`, `CategoryTiles`, `ArtistLine`, `WishForm`, `SideBand` |
| جست‌وجو (page 2, desktop) | `/search` | `SearchView` → `SearchBar`, `FilterBar`, `ResultsGrid`, `Pager` |
| جست‌وجو · بدون نتیجه (phone) | `/search` | `EmptyState`, `LinkChips` |
| صفحه‌ی کار (desktop; phone with the report form) | `/works/[id]` | `WorkDetail`, `AddToCart`, `ArtistCard`, `VerifiedBadge`, `ReportListing` |
| صفحه‌ی هنرمند (phone; phone without works) | `/artists/[id]` | `ArtistProfile`, `ResultsGrid`, `EmptyState` |
| مناسبت (desktop; phone without works) | `/occasions/[slug]` | `OccasionArt`, `Verse`, `ResultsGrid`, `EmptyState`, `LinkChips` |
| سبد خرید | `/cart` | `CartView`, `CartLine`, `QuantityStepper` |
| تحویل و پرداخت (saved addresses; new address) + summary states (prices failed, paying) | `/checkout` | `CheckoutFlow`, `AddressPicker`, `AddressForm`, `Alert` |
| سبد خالی (phone) | `/cart` (empty) | `EmptyState` |
| پیدا نشد (phone) | 404 | `Notice` (lost) |
| پرداخت | `/checkout/unavailable` | `Notice` (waiting) |
| خطا (phone) | `error.tsx` | `ErrorNotice` (spill) |
| ورود: شماره، کد، شماره‌ی تازه، خطا (phone) | `/sign-in` | `SignInFlow`, `Field` |
| فروش (desktop) | `/sell` | `SellHeroBlock` → `LandingHero`; `Section`, `SellProcess`, `SellReasons`, `SellTerms`, `ArtistLine`, `WishForm` (question), `SideBand` |
| از هنرتان بگویید (phone) | `/dashboard/about` | `AboutForm`, `Field` |
| اولین کار; کار تازه (phone) | `/dashboard/works/new` | `WorkForm`, `UploadDrop`, `PriceInput`, `OptionalFields` |
| حساب من · هنرمند (desktop) | `/dashboard` | `Dashboard` → `AccountHead`, `VerifiedBadge`, `Section`, `ResultsGrid`, `AboutPanel`, `VerificationPanel`, `PlanPicker` («طرح من»), `OrderList`, `Ledger` («سفارش‌ها و درآمد») |
| طرح من · confirm and toast (kit section) | `/dashboard` | `PlanPicker` → `ConfirmDialog`, `Toaster` |
| حساب من · خریدار (desktop) | `/dashboard` | `Dashboard` → `AccountHead`, `OrderList`, `Section`, `SideBand` |
| مدیریت · نمای کلی | `/admin` | `AdminShell`, `Overview` → `Ledger`, `WeekChart` |
| مدیریت · سفارش‌ها (list with CSV exports and pager, confirm and toast, empty) | `/admin/orders` | `AdminShell`, `OrdersTable` → `SearchTable`, `DataTable`; `AdminPager`; `ConfirmDialog`, `Toaster`; `EmptyState` |
| مدیریت · سفارش ۱۵ | `/admin/orders/[id]` | `AdminShell`, `OrderDetailView` → `OrderMove` |
| مدیریت · هنرمندان | `/admin/artists` | `AdminShell`, `CatalogTables` (`ArtistsTable`) → `SearchTable`, `DataTable` |
| مدیریت · هنرمند | `/admin/artists/[id]` | `AdminShell`, `ArtistOpsView` → `Ledger` |
| مدیریت · کارها (with CSV export) | `/admin/works` | `AdminShell`, `CatalogTables` (`WorksTable`) → `SearchTable`, `DataTable`; `AdminPager` |
| مدیریت · کاربران (with CSV export) | `/admin/users` | `AdminShell`, `UsersTable` → `SearchTable`, `DataTable`; `AdminPager` |
| مدیریت · کاربر | `/admin/users/[id]` | `AdminShell`, `UserOpsView` → `OrderList` |
| مدیریت · درخواست‌های تأیید | `/admin/verifications` | `AdminShell`, `VerificationTable` → `DataTable` |
| مدیریت · گزارش‌ها (open, hidden works, closed reports with «بازگشایی») | `/admin/reports` | `AdminShell`, `ReportTables` → `DataTable` |
| مدیریت · پیام‌ها (tabs «باز» with the reply note; «بسته‌شده») | `/admin/messages`, `?tab=closed` | `AdminShell`, `WishTable`, `ClosedWishTable` → `DataTable` |
| مدیریت · مناسبت‌ها و پیشنهادها | `/admin/occasions` | `AdminShell`, `CurationTables` → `DataTable` |
| مدیریت · تیم | `/admin/team` | `AdminShell`, `TeamPage`, `Field` |
| مدیریت · گزارش فعالیت | `/admin/log` | `AdminShell`, `TeamPage`, kind chips, `AdminPager` |
| حالت‌ها و بازخورد (kit section) | — | verification panel states, `WorkDetailSkeleton` (with and without photo), field focus, select (`controls.css`), `QuantityStepper`, `Toaster` (desktop, phone), `ConfirmDialog`, address card, card hover zoom |

Rules: a page change that moves, adds or removes a block updates its kit screen in the same change; a page with no kit screen gets one before it ships; tokens are edited in `src/tokens/tokens.css` and copied to the kit.

## Acceptance Criteria for brand deliverables

- [ ] Palette implemented as tokens with exactly the hex values above.
- [ ] Every text/background pair used in any design is listed in §5 "Verified contrast" with a ratio ≥ 4.5:1 (or ≥ 3:1 for large text).
- [ ] No screen has more than one `seal` primary button; no screen mixes `seal` and `indigo` primaries, except the homepage hero (§5 rule 2).
- [ ] Wordmark delivered as SVG in `ink` and `paper`; seal as SVG in `ink`, `paper` and `seal`; plus app icon and favicon.
- [ ] Wordmark is legible to 5 out of 5 Persian readers on first sight at 80px width.
- [ ] Every verse used appears in §4, is attributed, and has been checked against Ganjoor.
- [ ] No verse appears in transactional flows.
- [ ] Brand guide page shows: idea, character, voice samples, palette with contrast, logo sketches, type scale, spacing, graphic elements, and two sample screens (buyer home, artist onboarding).

## Logo production (decided)

- Phase 1 (now): working concept SVGs of the wordmark and seal, drawn in-house, used by the brand guide and components.
- Phase 2 (later): a calligrapher refines the signature wordmark; the files are swapped in without changing any component.
- The 5-of-5 legibility test applies to the final (phase 2) wordmark; the concept only needs to be readable.

## Occasion pages (decided)
Occasion pages (یلدا، نوروز، هدیه) combine three layers: **typography** (the seasonal verse as hero), **a light seasonal illustration** (thin line drawing in `ink`/`stone` with at most one palette accent — e.g. a pomegranate for Yalda, sabzeh for Nowruz), and **real product photos**. Illustrations never sit behind text and never replace product photos.

**System-page and empty-state drawings** (2026-12-26): hand-drawn Open Doodles (CC0, `public/illustrations/LICENSE.txt`), recoloured to `ink` lines with a `sand` fill — only on the not-found, error and payment-unavailable pages and the empty cart, never on product or verse pages.

## Open Questions
- Illustrator and illustration style sheet for occasion art.
