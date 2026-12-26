# Chooser + Two Landings Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Status:** done — merged 2026-12-25 (`286c7ac`); the remembered-path redirect is switched off for testing (`432954e`, F-01).

**Goal:** `/` becomes a two-door chooser; `/shop` and `/sell` are the buyer and artist landings; the choice is remembered in a cookie and `/` redirects returning visitors.

**Architecture:** A cookie `dastineh_path` (`shop` | `sell`) set by route handlers `/go/[path]`; `src/proxy.ts` redirects only `/`. Pages stay static. The current `HomeHero` halves become `ChooserDoors`; landing heroes reuse `Verse`, `SearchBar`, `ChipGroup`, `Steps`, `Button`.

**Tech Stack:** as Phase 1 (Next.js 16.5.3 proxy convention, Vitest, Playwright).

**Spec:** PRODUCT-SPEC §A, BRAND-SPEC §4–§5, TECHNICAL-SPEC §9.

## Global Constraints
- All Phase 1 constraints (PLAN.md) apply: 150-line limit, copy only in `src/copy`, tokens only, WCAG AA, 44px targets.
- Cookie: name `dastineh_path`, values `shop`/`sell` only, `Max-Age=31536000`, `SameSite=Lax`, `Path=/`, `Secure` in production.
- Redirects: `/go/*` → 303; proxy `/` → 307; only `/` is proxied (matcher `"/"`).
- One primary per landing (`/shop` seal search, `/sell` indigo CTA); two only on `/`.
- New Persian strings pass a translation-quality review before merge.

## Review Focus
1. Cookie with an unknown value (`dastineh_path=admin`) → `/` shows the chooser, no redirect loop. → Task 1.
2. `/go/anything-else` → redirect to `/`, cookie untouched. → Task 1.
3. Direct visit to `/sell` while remembered as `shop` → `/sell` renders (UC-0c). → Task 3 e2e.
4. Static assets and `/_next/*` never pass through the proxy. → Task 1 (matcher test).
5. Keyboard: both doors reachable with visible focus. → Task 3 e2e.

---

## Task 1: Remembered path (cookie, /go, proxy)
**Files:** Create `src/lib/path.ts`, `src/app/go/[path]/route.ts`, `src/proxy.ts`, `src/lib/path.test.ts`.
**Interfaces — Produces:** `PATH_COOKIE = "dastineh_path"`; `type UserPath = "shop" | "sell"`; `isUserPath(v: unknown): v is UserPath`; `GET(req, { params })` in the route; `proxy(req: NextRequest)` + `config = { matcher: "/" }`.
- [ ] Failing tests: `proxy` on `/` with cookie `sell` → 307 to `/sell`; with no cookie or `admin` → `NextResponse.next()` (no `location`); `GET /go/shop` → 303 to `/shop` and `set-cookie` contains `dastineh_path=shop`, `Max-Age=31536000`, `SameSite=lax`, `Path=/`; `GET /go/admin` → 303 to `/` and no `set-cookie`; `config.matcher === "/"`.
- [ ] Implement → tests pass → commit `feat: remembered path cookie and proxy`.

## Task 2: Copy for chooser, switch links and artist landing
**Files:** Modify `src/copy/home.ts`, create `src/copy/sell.ts`, modify `src/copy/index.ts`, `src/copy/copy.test.ts`.
**Produces:** `copy.home.chooser.{buyerDoor, artistDoor}`, `copy.home.switchToSell`, `copy.sell.{switchToShop, whyTitle, why: {title, body}[3], feesTitle, fees}`.
- [ ] Failing test: `copy.sell.fees` contains «۱۵٪»; `copy.sell.why` has 3 items.
- [ ] Draft strings; run translation-quality review; apply; tests pass → commit `feat: copy for chooser and landings`.

## Task 3: Chooser, /shop, /sell pages
**Files:** Rename `HomeHero` → `ChooserDoors` (verse + door button per half, links to `/go/shop`, `/go/sell`); create `src/components/ShopHero/*`, `src/components/SellPitch/*`; `SiteHeader` gets optional `switchLink?: { href: string; label: string }`; pages `src/app/page.tsx`, `src/app/shop/page.tsx`, `src/app/sell/page.tsx`; e2e `e2e/home.spec.ts` (rewritten), `e2e/landings.spec.ts`; update `e2e/a11y.spec.ts`, `e2e/layout.spec.ts` paths to include `/shop`, `/sell`.
- [ ] Failing e2e: UC-0a (tap buyer door → `/shop`; reopen `/` → `/shop`); UC-0b (switch link → `/sell`; `/` → `/sell`); UC-0c (cookie `shop`, visit `/sell` → stays); `/` has one `primary` + one `artist` variant, `/shop` one `primary` and no `artist`, `/sell` one `artist` and no `primary`; Tab reaches both doors with visible outline; axe clean and no horizontal scroll on `/`, `/shop`, `/sell` at 320–1280px.
- [ ] Implement → `npm run verify`, `npx playwright test e2e` green → commit `feat: chooser and buyer/artist landings`.
