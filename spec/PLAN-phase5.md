# Phase 5 Implementation Plan — Basket, delivery details, confirmations, product quantity, shop first screen

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Status:** done — merged 2026-12-26 (`b3e28f4`).

**Goal (owner, 2026-12-26):** a clean basket list (photo, name, quantity, price, total; remove, +/−); a delivery step before payment where a signed-in buyer picks one of several saved addresses (or adds one); a confirm dialog before committing actions and toasts after them; the product page shows whether the work is already in the basket and how many, and lets the buyer choose a quantity; `/shop` opens on the search and the chips only, with a moving arrow at the bottom that scrolls to the works.

**Architecture:** Migration `004_addresses.sql` (`addresses`, one user → many). `src/api/addresses.ts` (owner-scoped reads/writes), Server Actions in `src/features/checkout`. Feedback layer in `src/features/feedback`: a Zustand toast store and a promise-based `confirm()` store, rendered once by `FeedbackHost` in `Providers`; presentational `Toaster` and `ConfirmDialog` (native `<dialog>`) in `src/components`. Cart store gains `add(id, qty)`. No full page loads (Tech §10).

**Spec:** F-02, F-06, F-08, F-09 (updated in this phase); Brand §5 (one primary per screen, `seal` on the buyer side), §8 (white space).

## Decisions (implementer's calls — owner may change; recorded in the feature specs)
- **What asks for confirmation:** removing a work from the basket, deleting an address, and going to payment (the dialog repeats the address and the total). Adding to the basket and +/− don't ask — they are undone in one tap — but adding shows a toast.
- **Toasts:** added to basket, removed from basket, address saved, address deleted. Polite live region, 4 s, never the only place an error is shown.
- **Basket layout:** one flat list (photo 72px, title linking to the work, artist name, unit price, stepper, line total, remove), then a summary with item count and total. Artist grouping is dropped from the view (shipping is per order by Dastineh, F-16).
- **Delivery details:** recipient name, mobile (any digit system, `normalizePhone`), province, city, street address, postal code (10 digits). Up to 10 addresses per user. The newest is selected by default; the list is radio cards.
- **Checkout route:** `/cart` «ادامه‌ی خرید» → `/checkout` (sign-in required, `next=/checkout`). «پرداخت» → confirm → `/checkout/unavailable` (F-09.R3, no order).
- **Product quantity:** a stepper (1–99) beside «افزودن به سبد»; a line under it: «۲ عدد در سبد شما · دیدن سبد» when the work is in the basket.
- **Shop first screen:** verse, search and chips centred in one viewport (`100svh` minus the header); a round arrow button at the bottom centre that gently bobs (off under `prefers-reduced-motion`) and smooth-scrolls to the works.

## Global Constraints
- All earlier constraints apply (150 lines/file, copy in `src/copy`, layers guardrail, no full page loads, WCAG AA, 44px, RTL, Persian digits).
- New Persian strings: one translation-quality review batch before the gate.

## Review Focus
1. A user posting another user's address id to delete/select → refused, nothing leaked.
2. Malformed address (landline, 9-digit postal code, empty fields, 2000-char street) → field errors, nothing stored.
3. Confirm dialog: Escape/cancel does nothing; focus returns to the trigger.
4. Checkout opened signed out or with an empty basket → sign-in with `next`, or the empty state.
5. Product page quantity + add twice → basket quantity is the sum, capped at 99.

---

## Task 1: Feedback layer — toast + confirm stores, `Toaster`, `ConfirmDialog`, `FeedbackHost`; unit tests (store, a11y).
## Task 2: Product page — `AddToCart` with stepper, in-basket line, toast; store `add(id, qty)`; tests.
## Task 3: Basket list — new `CartView` layout, confirm before remove, toast; e2e updated.
## Task 4: Addresses — `004_addresses.sql`, `src/api/addresses.ts`, validation; api tests incl. Review Focus 1–2.
## Task 5: Checkout — `/checkout` page, address picker and form, confirm before payment; e2e (UC1).
## Task 6: Shop first screen — full-height hero, scroll arrow; sizing e2e.
## Task 7: Copy review, specs, gate (verify, build, full e2e, screenshots), merge into `main`.
