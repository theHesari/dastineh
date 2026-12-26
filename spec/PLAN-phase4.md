# Phase 4 Implementation Plan — Verification, team tools, occasion pages, error page

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Status:** done — merged 2026-12-26 (`b2359aa`). Since Phase 6 every occasion has its own verse (F-19.R2).

**Goal:** Artists can ask to be verified (F-13); the Dastineh team works the verification and report queues, edits occasions and picks featured works (F-18); buyers get occasion pages (F-19); unexpected errors land on a calm Persian error page (F-20). Reviews, shipping and payouts stay blocked until online payment.

**Architecture:** Migration `003_team.sql`: `users.role` (`team` or null), `verifications` (one row per artist: status, reason, timestamps), `works.hidden_at` and `works.featured_at`, `reports.resolved_at/resolution`, `occasions.active`. Team pages under `/team/*`, guarded server-side by role. Team lists use **TanStack Table** (sorting, filtering). Writes are Server Actions; lists refresh through TanStack Query or router refresh — never a full page load.

**Spec:** F-13, F-18, F-19, F-20; Brand §4 (verses), §5 rule 6 (`ink` primary for team screens).

## Decisions (implementer's calls — owner may change; recorded in the feature specs)
- **Team access:** a `team` role on users, granted by `npm run team:add <phone>` (no sign-up path). `/team/*` refuses everyone else (not-found, no hint the area exists). One role for now; no separate curator/admin.
- **Verification without shipping:** the artist taps «درخواست تأیید» on the dashboard → «در انتظار دریافت نمونه». Pickup and return are arranged by the team offline until F-16 exists; the team moves it to «در حال بررسی», then «تأیید شد» or a short reason. After a "not approved", the artist may request again. The team can withdraw a badge later.
- **Report actions:** dismiss, or hide the work (`hidden_at`; hidden works disappear from search, landings, artist pages and their own page shows not-found). Hiding is reversible.
- **"Published only":** a work is published unless hidden — this closes the gap the Phase 2 review found (F-04.R2, F-06.R7, F-07.R4).
- **Occasions:** the team can rename, reorder and switch occasions on/off (no delete — works keep their tags). Inactive occasions vanish from chips and pages.
- **Featured works:** the team marks works as featured; the `/shop` strip shows featured works first, then newest. Not paid placement — there is no way to pay for it.
- **Occasion pages:** `/occasions/[slug]`. The `/shop` occasion chips link there; search filters stay filters. Hero: the approved verse if one exists (Nowruz only, Brand §4), else the occasion name as a plain heading. Line illustrations: in-house concept SVGs (pomegranate, sabzeh, gift), swapped for the illustrator's later.
- **Error page:** `src/app/error.tsx` with «تلاش دوباره» and a way home.

## Global Constraints
- All earlier constraints apply (150 lines/file, copy in `src/copy`, layers guardrail, no full page loads, WCAG AA, 44px, RTL, centered layout).
- Team screens: `ink` primary only; one primary per screen; Persian RTL.
- New Persian strings: one translation-quality review batch before the gate.

## Review Focus
1. A non-team user (or signed-out visitor) opening `/team/*` or posting a team action → refused, no data leaked.
2. A hidden work never appears anywhere public, including the cart (dropped with the existing note) and direct URLs.
3. Verification status changes only through the team screens; the artist sees exactly one status.
4. An inactive occasion's page and chip disappear; its works stay reachable by search.
5. Two team members acting on the same report/verification at once → one consistent final state.

---

## Task 1: Schema, roles and guards — `003_team.sql`, `src/api/team.ts`, `requireTeam()`, `scripts/team-add.mts`; tests for role guard and hidden/featured filters in `searchWorks`/`getWork`/`getArtist`/`listRecentWorks`.
## Task 2: Verification (artist side) — dashboard request button and status panel (F-13.R2, R4, R9); tests.
## Task 3: Team shell and verification queue — `/team`, `/team/verifications` (TanStack Table), status actions (F-18.R2–R3, R8); e2e.
## Task 4: Report queue — `/team/reports`: dismiss / hide / unhide (F-18.R4); e2e incl. Review Focus 2.
## Task 5: Occasions and featured works — `/team/occasions` (rename, reorder, on/off), featured toggle; `/shop` strip order (F-18.R5–R7); e2e.
## Task 6: Occasion pages — `/occasions/[slug]` with verse/heading, concept illustration, works, empty state; `/shop` chips link here (F-19); e2e.
## Task 7: Error page — `src/app/error.tsx` (F-20.R2); e2e via a forced failure.
## Task 8: Copy review, gate (a11y, layout, centering, no-reload on new pages), feature specs updated, fresh final review, merge into `main`.
