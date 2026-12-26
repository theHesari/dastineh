# Phase 6 Implementation Plan — Controls, occasion verses, sample catalog, artist story, prototypes and layout spec

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Status:** done — merged 2026-12-26 (`127c3af`).

**Goal (owner, 2026-12-26):** the dropdown matches the UI; text fields lose the floating focus outline; every occasion has a verse; more sample artists and works with real photos (Unsplash); a new artist explains their art before adding works, and buyers can read it; the UI-kit prototypes match the built pages; the specs pin spacing and name the prototype for each page.

**Architecture:** `src/app/controls.css` (site-wide field focus + select, with `appearance: base-select` where supported). Verses stay in `src/copy/occasions.ts`, approved in Brand §4. Migration `005_artist_story.sql` adds `artists.photo_url`; `bio` already exists. Sample photos are downloaded once, re-encoded to WebP and served from `public/samples/` (credits in `public/samples/CREDITS.md`). New route `/dashboard/about` (Server Action, client-side redirect). UI kit gains one screen per built page, split across files under 150 lines.

**Spec:** Brand §4 (verses), §8 (space — new per-page layout table), §9 (controls), new §12 (prototypes); F-07, F-06, F-11, F-12, F-19.

## Decisions (implementer's calls — owner may change; recorded in the specs)
- **Focus on text fields:** the border becomes a 2px ink line (no outline gap, no halo). Buttons, chips and links keep the outline ring.
- **Select:** our field box with a thin chevron; in Chromium the open list is a paper card with a tinted choice. Safari/Firefox keep their own open list (styling it needs a custom listbox, which loses native keyboard and screen-reader behaviour).
- **Artist story step:** after sign-up, before the first work, one screen «از هنرتان بگویید»: craft (required), city (optional), story (required, up to 1,200 characters). This replaces F-11.R2's "no step between" at the owner's request. Editable later from the dashboard. Buyers read it on the artist page; the product page shows its first lines with a link.
- **Sample artists' images:** hands and workshops, never faces — the sample artists are fictional, so a real stranger's face must not stand in for one.
- **Separators next to digits:** «·» reads as Persian zero beside numbers; use «، » there.

## Global Constraints
- All earlier constraints apply (150 lines/file, copy in `src/copy`, layers guardrail, no full page loads, WCAG AA, 44px, RTL, Persian digits).
- New Persian strings and verses: one translation-quality review batch; verses verified on Ganjoor.

## Review Focus
1. A user posting the about form for another artist → only their own profile changes.
2. Story with 5,000 characters, empty craft, whitespace-only story → field errors, nothing stored.
3. An artist who already has a story is never sent back to the about step.
4. Select keyboard use (arrows, typing, Escape) still works in the styled picker.
5. Missing sample image file → card shows the placeholder, no broken image.

---

## Task 1: Controls — `controls.css`, remove per-component outlines; screenshot check.
## Task 2: Occasion verses — Ganjoor-verified Yalda and gift verses; Brand §4; F-19.
## Task 3: Artist story — migration 005, validation, `saveAbout` action, `/dashboard/about`, gate on works/new, dashboard section; tests.
## Task 4: Show the story — artist page section, product page excerpt; tests.
## Task 5: Sample catalog — more artists and works, Unsplash photos in `public/samples`, seed; tests updated.
## Task 6: Prototypes — UI-kit screens for chooser, /shop, /sell, product, cart, checkout, about step, first work; republish.
## Task 7: Layout spec — Brand §8 per-page spacing table, §12 prototype map; sizing e2e pins the table.
## Task 8: Copy review, gate (verify, build, full e2e, screenshots), merge into `main`.
