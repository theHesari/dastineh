# Phase 7 — Code fixes from the spec sync

**Status:** done — merged into `main` 2026-12-26 (fast-forward; `main` at `5432573`).

**Goal (owner, 2026-12-26: "start"):** fix the places where the code broke a deliberate spec rule, found when the specs were synced with the code.

## Done
- **Stock** (F-06.R15, F-08.R18, F-11.R20): never offer more than the stock left; sold-out and all-in-basket states; basket stepper capped and over-stock lines lowered with a note; invalid stock refused with a field error. Sample works have stock (8 by default, the kilim 1, the Meybod jug 2).
- **Errors announced** (F-10, F-09): every `Field` error has `role="alert"`.
- **404 primary** (F-20.R1, R5): the home link is the page's one primary again.
- **Hidden works**: the dashboard says when every work is hidden (F-12.R19); hidden works take no new reports (F-15.R10).
- **Selected chip** (F-05.R9): a check icon as well as colour.
- **Photos** (Tech §3.2): `next/image` with `sizes`, lazy below the fold, `priority` on the product page.
- **Small consistency**: one `metaSeparator` («·») from copy for maker lines; `sharp` declared in `package.json`; `types/listing` no longer imports from components; unused hero copy and `ChipGroup`'s link mode removed; the UI kit's 404 shows the primary.

## Left open (owner's call)
- A cap on featured works (F-18.R6), the badge seal size (16px vs Brand §6's 24px minimum), inactive occasions on the add-work form, whether zero-result suggestions should keep the query, an unparsable price filter being ignored, saying on `/sell` that commission is returned on a returned sale (F-17.R2b), the wordmark typeface.
