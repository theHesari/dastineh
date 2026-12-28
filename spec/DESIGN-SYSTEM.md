# Dastineh — Design System (v2)

**Status:** approved by the owner 2026-12-27 (kit demo `ui-kit/v2.html`). Replaces BRAND-SPEC §7–§9 for everything on screen
(voice, poetry, logo and colour values stay in BRAND-SPEC). Each rule says *what*, *why*, and how to check it.

**The one idea:** the artist's work is the hero; the interface is the quiet table it sits on. Every rule below follows
from that. A screen that draws the eye to a button, a frame or a colour before the work fails the system.

## 1. Colour: roles, not decoration

| Role | Token | Used for | Never for |
|---|---|---|---|
| Page | `paper` #FFFFFF | every page background | — |
| Photo frame | `cream` #FAF6F0 | the frame behind every work photo and occasion drawing; the empty-photo state | text blocks, buttons |
| Bands | `cream` | at most one full-width band per page (the «هنرمند هستید؟» band and its sell-side twin) | — |
| Text | `ink` #1F1A17 | titles, body, prices, primary icons | — |
| Quiet text | `stone` #6B625A | maker · city, captions, helper text (5.9:1, passes) | prices, anything to act on |
| Rules | `sand` #EDE3D6 | hairlines between rows and groups | control borders |
| Control border | `dust` #8C837A | fields, outline buttons, chips | text |
| Buyer accent | `seal` #0B6870 deep turquoise (hover `seal-dark` #08525A, tint `seal-tint` #E2F0F0; 6.5:1 with white) | the logo; the *one* primary action on a buyer screen; the current page in the nav (2px underline) | chips, links, icons, badges, hovers, headings |
| Artist accent | `indigo` #2B3A67 | the same roles on artist screens | the same |

- **One accent moment per screen.** Count them: logo + one primary action + the current-nav underline. A fourth red or indigo thing is a defect.
- The buyer accent was red until 2026-12-27; the owner changed it because red read as an error. The token keeps the
  name `seal` (the stamp), only its value changed. Turquoise echoes the glaze on Persian pottery.
- States (success, warning, error) keep their own pairs and appear only in messages and status pills.
- Check: screenshot in greyscale; the work photos must still be the strongest thing on the page.

## 2. Type: two voices, six sizes

- **Display voice** — page titles (H1) and section titles (H2) only. One weight. The face is chosen in the kit demo
  — **Vazirmatn ExtraBold (800)**, owner's pick. Never for body, buttons, prices or labels.
- **Text voice** — Vazirmatn, weights 400 and 600 only; digits in Dastineh Digits (IBM Plex Sans Arabic).

| Name | Size / line | Voice | Use |
|---|---|---|---|
| `display` | 40 / 1.25 (28 on phones) | display | H1: page title, landing heading |
| `title` | 28 / 1.3 (22 on phones) | display | H2: section title |
| `lead` | 20 / 1.6, 400 | text | intro line under a title; the verse |
| `body` | 16 / 1.8, 400 | text | reading text, fields, buttons (600) |
| `small` | 14 / 1.7 | text | card title (600), price (600), nav, chips, table text |
| `caption` | 13 / 1.6, 400 | text | maker · city, photo captions, counts, helper text |

- No other sizes. No size under 13px. H3 is `body` 600 — not a new size.
- Prices: tabular digits, `ink`, the unit «تومان» in `caption` `stone` after the number.

## 3. Grid and space

- **Grid:** 12 columns, max 1200px, gutter 24px (16px on phones), page margin 32px (16px on phones).
  Every block starts and ends on a column line. Photo bands may run full width; text never does.
- **Space scale:** 4 · 8 · 16 · 24 · 32 · 64 · 96. Nothing in between.
- **Rhythm (the only spacings that exist):**
  - inside a group (label → value, title → maker → price): 4–8
  - between items in a set (cards, fields, rows): 24
  - between groups on a page: 32 phones / 64 wide
  - between sections: 64 phones / 96 wide; first line under the header: 32 phones / 64 wide
- **Alignment:** everything is start-aligned (right in RTL). Centred only for empty states, system pages and the
  chooser's two doors. (This removes the old mixed centred/start rule.)
- **Section layout:** the title sits in the start margin (3 columns): title, one-line lead, and «بیشتر ببینید» at its
  foot; the content takes 9 columns and starts on the same top line. On phones the title row sits above the content.

## 4. Photos: one frame for every work

- Every work photo sits in the same **4:5 frame**, `cream` background, **square corners**, `object-fit: cover`.
  Artist portraits: 1:1 frame, square corners. Nothing is written or stamped on a photo.
- Missing photo: the `cream` frame with the work's craft icon (1.5px `stone` line), never a flat colour block.
- Hover/focus: the photo scales to 104% over `--t-calm` inside its frame; nothing else moves.
- **Photo standard for artists** (shown at upload, with three example pairs good/poor): daylight, plain light
  background, the object centred with room around it, upright 4:5, at least 1600px tall; one extra photo may show
  hands at work. The frame makes mixed photos look related; the standard makes them look like one shop.

## 5. Shape and lines

- Corners: **0** for photos, frames and panels; **6px** for buttons; **8px** for fields and chips; **pill** only for the search
  box (owner's pick). Nothing else is rounded.
- Cards have no box, border or shadow: a card is a photo frame plus three lines of text.
- Hairlines: 1px `sand` between rows and groups. Shadows only on overlays (menus, dialogs, toasts).

## 6. Components (one version each)

| Component | Spec |
|---|---|
| Header | 64px, `paper`, 1px `sand` rule. Start: seal + «دستینه». End: search icon, basket (count), account. Under it, a row of section links (buyer: categories and «مناسبت‌ها»; artist: «چطور کار می‌کند»، «طرح‌ها»، «سؤال‌ها») in `small`, the current one with the 2px accent underline. Phones: one row, links in a scrolling strip. |
| Breadcrumb | product, artist and search pages: `caption` `stone`, chevron separators, current item `ink`; 32px under the header. |
| Primary button | filled accent, `paper` text, 48px tall, **6px corners**, `body` 600, padding 0 32px, width fits its label (min 160px); full width only on phones (< 600px). Hover `-dark`; focus 2px `ink` ring, 2px offset; disabled 40% opacity. One per screen. (Chosen 2026-12-27 after the owner declined sharp, framed and line styles: lighter than a full-column bar, still clearly a button.) |
| Secondary button | 1px `dust` outline, `ink` text, same size and corners; hover: `ink` outline. «افزودن به سبد» is primary; «ذخیره»، «بیشتر ببینید» are secondary or text. |
| Text button | `ink` text with an icon, underline on hover. |
| Field / select | 48px, 1px `dust`, 8px; focus = 2px `ink` border. Label above in `small` 600. |
| Search | pill, 56px, button inside (owner's pick); the button is the screen's primary action only on landings. |
| Filter chip | 40px, 1px `dust`, 8px, `small`; selected = `ink` fill, `paper` text (not accent). |
| Product card | 4:5 frame → 16px → title (`small` 600, two lines max) → maker · city (`caption` `stone`, verified icon after the name) → price. Grid: 2 columns phones, 3 at 900px, 4 at 1200px, 24px gaps. |
| Product page | breadcrumb → photo 7 columns │ details 5 columns. Details: maker (`caption`), title (`display` voice at `title` size), price, primary button full column width, then facts as label │ value rows with `sand` hairlines, then the maker block. |
| Status pill | `caption`, 24px, state pair colours, pill — the only pill besides search. |
| Band | full-width `cream`, 64px padding, title + one line + secondary button. One per page. |

## 7. Motion

Unchanged from BRAND-SPEC §9 (photo zoom, card → product, in-place filters, reduced motion off). Add: nothing animates
on load; colour and border changes take `--t-quick`.

## 8. Both sides

Every rule applies to `/shop` and `/sell` alike; only the accent changes (seal ↔ indigo). A component that exists on
one side exists on the other in the same shape.

## 9. How a screen is checked (before the owner sees it)

1. Greyscale screenshot: photos lead.  2. Accent count ≤ 3.  3. Only the six type sizes (computed styles).
4. Only scale spacings; every block on a column line.  5. All text ≥ 4.5:1.  6. One primary action.
7. Phone (390px) and wide (1440px), no sideways scroll.  8. The sell-side twin follows the same rules.

## 10. Owner's picks (2026-12-27, kit «گزینه‌ها برای انتخاب»)

- **Illustrations — option ب «دو رنگِ هر سمت»** (2026-12-28; replaced الف «چاپ دستی» of 2026-12-27): the same
  drawings (chooser doors, occasions), 2.25px `ink` lines over flat fills in the side's two colours, set exactly under the
  lines — `seal` and `seal-tint` on buyer screens (the jar, every occasion), `indigo` and `indigo-tint` on artist screens
  (the pot). A drawing shares the primary action's colour, so it **counts as one of the screen's three accent moments**
  (§1). The clay colour is gone.
- **Occasion tiles show the occasion's drawing**, never a work photo: the drawing at 56% of the 4:5 `cream` frame, settling
  to 104% on hover like a photo (the icon only for an occasion that has no drawing yet).
- **/sell — option الف:** pricing on a full-width `indigo-tint` #E8EBF3 band with the two plan panels in `paper` on it
  (this is the page's one band); the process as a horizontal numbered timeline; the reasons as large figures.
  **Sell side only** — the owner asked that /shop keep its current layout (an explicit exception to §8 parity).
- **Product rows scroll sideways** (scroll-snap, ~4.5 cards visible on desktop, ~1.6 on phones, arrows at the section
  title's end on desktop); long lists in «حساب من» scroll inside a box (max 480px) with a sticky header.
