# Phase 8 Implementation Plan — Polish: motion, shop sections, search, badge, drawings

**Status:** built on `phase8-polish` (2026-12-27), not yet merged into `main`. Rounds:
- Polish (round one): hover zoom, page transitions, fuller /shop, search box, seal-only card badge, chooser drawings, wish form — `7950037`; search filters update in place, only opening a work animates, kit options — `8c2bdc0`.
- Owner's picks: verified icon, hands hero, margin sections, artist line, inline request box on /shop and /sell — `4be0415`.
- Product lists loading more in place (ProductList) — `4660ddc`, reverted at the owner's request — `19976d2`; the search pager stays.
- «حساب من» rebuilt from kit pieces (`AccountHead`, owner's pick الف) — `29b5292`.
- Admin app (F-21) on its own port: kit drafts `cfe25b6`; overview, orders, artists, works, users and team queues, orders recorded at checkout (`007_orders`), sample business data — `8340e54`; e2e and kit fixes `6499ae7`; admin copy review `12c2a89`.
- Audit fixes: round 1 (kit covers every page; checkout keeps the buyer when an order isn't saved; admin sign-in for expired sessions) — `9843e3d`; round 2 (buyer, artist and admin journeys, every action) — `c933f9c`; round 3 (specs match the code; order and stock fixes) — `a69834d`.
- Operations (2026-12-27, not yet committed): migration `008_operations` (plan history, order history, activity log, message replies, who resolved a report); artists choose their plan in «حساب من» (F-17.R12) and see sales, commission, subscription and net (F-12.R22); Dastineh's income = commission + subscription (F-17.R13, F-21.R3); admin paging of 100 with sticky table headers (F-21.R7), activity log, order / artist / user pages, team page, message tabs with reply notes, closed reports with reopen, CSV exports (F-21.R12–R19); real 404 status for missing works, artists and occasions (F-06.R7, F-07.R13, F-19.R10); the no-JS search box keeps filters (F-05.R15).

**Goal (owner, 2026-12-26):** the UI felt raw. Asked for: zoom on hover in product lists, smooth transitions, a fuller `/shop` banner, small drawings on the buy/sell chooser, a better search button, more home sections (clusters, an artist intro, "tell us what you couldn't find"), and the card badge without its text in a different colour. A first demo with tile patterns and load animations was declined ("a BIG NO"), so this phase keeps motion to hover, focus and page changes, and uses no patterns.

**Spec:** F-02.R1a–R1b, R8–R14; F-12.R22; F-17.R12–R13; F-21.R12–R19; F-01.R12; F-05.R14; F-06.R16; F-13.R14; F-18.R17; Brand §6, §8, §8.1 `/shop`, §9 (margin section, drawings, motion), §12; Technical §10.6, §11 (`006_wishes`).

## Owner's picks (2026-12-27, from the kit options)
- Badge: a simple rosette-tick icon after the maker's name — not the seal ("using the logo misleads").
- Hero: the maker's-hands photo, credited (option ب); same on /sell with another maker.
- Sections: title in the margin, sticky while the section scrolls, «بیشتر ببینید» at the end.
- Artist intro: one sentence from their story, with the space on the text.
- Request form: inline box; /sell twin for artists' questions. Twin bands on both landings.
- Declined in round one: arch frames, tile patterns, page-wide crossfade, circle around the seal, the artist spotlight, the vertical form stack.
- Search filters update in place (no reload); only opening a work animates.

## Decisions from round one (implementer's calls; superseded where the picks above differ)
- **Banner:** real work photos in arch-topped frames (a Persian window) under the search, instead of an illustration; the 40%-air first screen and the scroll arrow are gone.
- **Search:** one rounded box with the seal button inside it.
- **Badge on cards:** the seal mark alone (24px, red) on a white round chip; on product and artist pages a white chip with a sand border.
- **Chooser drawings:** one 112px line drawing per door, in the occasion-art hand.
- **Sections:** fresh works → occasions → types → one artist (cream) → wish form → makers band (indigo-tint).
- **Wish form:** text + optional mobile, five a day per anonymous cookie; the team reads them in the admin app («پیام‌ها», F-21).
- **Motion:** hover zoom 106% over 0.7s, page crossfade 0.25s, card → product photo morph 0.45s (React View Transitions). No load animations, nothing loops; reduced motion turns it off.

## Tasks
1. Card zoom, seal-only badge, motion tokens. 2. Search box. 3. View transitions. 4. `showcase` queries + hero arch shelf. 5. Landing sections. 6. Wishes: migration 006, validation, action, form, team page. 7. Chooser drawings. 8. Copy review (Opus reviewer: 5 fixes applied). 9. Specs. 10. Tests: unit (showcase, wishes, validate, card), e2e (sizing, wish, team-wishes, layout). 11. UI kit screens «خرید» and «صفحه‌ی آغاز» after the owner approves the look.
