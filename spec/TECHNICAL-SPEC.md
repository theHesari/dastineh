# Dastineh (دستینه) — Technical Specification

> How the product must behave technically: non-functional requirements and architecture decisions. No implementation details.
> What we build: [Product Spec](PRODUCT-SPEC.md). Identity: [Brand Spec](BRAND-SPEC.md).

Status: draft v0.1 · Last updated: 2026-12-25

Wording: **MUST** = required, **SHOULD** = expected unless a recorded decision says otherwise, **MAY** = optional.

---

## 1. Overall Technical Requirements
1. The UI MUST be right-to-left (RTL) Persian throughout, including layout mirroring, icons with direction, and form alignment.
2. The UI MUST be mobile-first and fully responsive from 320px to wide desktop.
3. Design tokens (color, type, spacing, radius) MUST come from the [Brand Spec](BRAND-SPEC.md) and be defined in one place, so components never hard-code values.
4. Numbers, prices and dates MUST be shown with Persian digits; prices in Toman; dates in the Solar Hijri (Jalali) calendar.
5. Light mode only for v1. Dark mode MAY be added later with its own verified contrast table.

## 2. Accessibility
1. MUST meet **WCAG 2.2 AA**.
2. Text contrast MUST use only the pairs verified in Brand Spec §5.
3. Every interactive element MUST have a visible focus state (Brand Spec §5 rule 4) and be keyboard reachable.
4. Touch targets MUST be at least 44×44px.
5. Status and errors MUST NOT rely on color alone.
6. Images of products MUST have meaningful alt text (artists are prompted for it; a sensible default is generated from the title).

## 3. Performance
1. Homepage and product pages SHOULD reach Largest Contentful Paint ≤ 2.5s on a mid-range phone over a typical Iranian 4G connection.
2. Product images MUST be served in modern formats at responsive sizes and lazy-loaded below the fold.
3. Fonts: Vazirmatn MUST be self-hosted and subset; text MUST remain visible while fonts load.

## 4. Availability in Iran
1. The site MUST work without depending on services commonly blocked or unreliable in Iran (e.g. Google Fonts, Google Maps, foreign CDNs at runtime). All runtime assets SHOULD be self-hosted or on providers reachable from Iran.
2. When payments go live, they MUST use an Iranian payment gateway (Shaparak-connected). **v1 has no payment gateway** — the pay action routes to an explanation page (Product Spec §E.4).
3. Sign-in MUST work with an Iranian mobile number + one-time SMS code.
   - **No SMS provider yet.** In development mode only, the one-time code is shown on screen instead of sent. This MUST be impossible to enable in production (build-time flag, off by default).

## 5. Security & Privacy
1. All traffic MUST use HTTPS.
2. One-time codes MUST expire (≤ 2 minutes) and be rate-limited per number and per IP. Each guess claims an attempt atomically (5 per code) and wrong guesses are capped per number across codes (10 per hour). The client IP comes from the rightmost `X-Forwarded-For` entry only when `TRUST_PROXY=1` (deployed behind our own proxy); otherwise the header is ignored.
   - Post-sign-in redirects accept only same-site paths (no control characters or backslashes; origin re-checked).
3. Personal data (phone, address, payout details) MUST be visible only to the owner and, where needed for an order, to the other party of that order.
4. Payout details MUST be stored encrypted and never shown in full after entry.
5. Uploaded images MUST be validated (type, size) and stripped of location metadata.

## 6. Trust & Moderation
1. Products MUST NOT be publicly listed until they pass the publishing rules (required fields present). Verification («دست‌ساز تأییدشده») is a separate, admin-granted status.
2. Listing reports MUST be queued for admin review with the reporter's reason.
3. No ad or paid-placement system exists in v1.

## 7. Tech Stack & Architecture
Decisions (one line each, with reason):
- Frontend — **React component library + Next.js** (2026-12-25; pinned: Next.js 16.5.3, React 19.3.1, TypeScript 5, Vitest 5, Playwright 1.66; fonts via @fontsource): server-rendered product pages for fast first load and search visibility; components consume Brand Spec tokens.
- Client state — **Zustand** (persisted cart) and **TanStack Query** (server data fetched from the browser, e.g. fresh cart prices) (2026-12-25, owner request).
- Backend / data store — **Node.js (TypeScript) + PostgreSQL** (2026-12-25): one language across the stack; relational data for orders, payouts, inventory.
- Hosting — **Iranian cloud** (2026-12-25), provider TBD, leaning Liara: reachable inside Iran, satisfies §4.
- Payment gateway — **none in v1** (2026-12-25).
- SMS provider — **none yet** (2026-12-25); dev mode shows the code on screen (§4.3).

## 8. Code Organization
1. Concerns MUST be separated; each kind of code lives in its own place:
   - **types** — shared TypeScript types and domain models, no logic;
   - **api** — all data access (HTTP clients, server actions, queries); components never fetch directly;
   - **components** — presentational UI only, driven by props; one component per file;
   - **features / hooks** — state and behavior that connect api to components;
   - **tokens** — design tokens generated from the Brand Spec, the only source of colors, type, spacing and radii;
   - **copy** — all user-facing Persian strings in one place, so copy can be reviewed (see Brand Spec §3) without reading code.
2. **No file may exceed 150 lines of code** (blank lines and comments excluded). Enforced by ESLint `max-lines` (`max: 150, skipBlankLines: true, skipComments: true`) in CI. Generated files, lockfiles and specs are exempt. A file nearing the limit is split by responsibility, not by arbitrary cut.
3. Dependencies point one way: components → tokens/copy/types; features → api/types/components; api → types. Never the reverse.

## 9. Remembered path (chooser)
1. The choice is stored in a first-party cookie `dastineh_path` with value `shop` or `sell` only — no personal data; `Max-Age` one year, `SameSite=Lax`, `Path=/`, `Secure` in production.
2. Doors and switch links go through `/go/shop` and `/go/sell`, which set the cookie and redirect (303) to the landing. Any other value is ignored and redirects to `/`.
3. A request proxy (`src/proxy.ts`) redirects `/` (307) to the remembered landing when the cookie holds a valid value; otherwise `/` serves the chooser. Only `/` is redirected; direct visits to `/shop` and `/sell` are never redirected.
4. The chooser and both landings stay statically rendered; reading the cookie happens only in the proxy.
5. Works without JavaScript (plain links and server redirects).
6. Links to `/go/*` MUST NOT be prefetched (`prefetch={false}`): a prefetch is a GET and would silently change the remembered path.
7. **Currently switched off** (2026-12-25, owner testing): the redirect runs only when `REMEMBER_PATH=on`. The cookie is still set. Turn on before launch.

## 10. Navigation without full page loads
1. No click on any link or button may reload the whole page (owner request, 2026-12-25). Internal links MUST use `next/link`; GET forms (search, filters) MUST use `next/form`; writes go through Server Actions or TanStack Query mutations.
2. Pages stay server-rendered (fast first load, readable by search engines); only navigation and updates happen in the browser.
3. Guarded by `e2e/no-reload.spec.ts`, which walks the buyer and artist journeys and fails on any full page load.

## Open Questions
- Iranian cloud provider (ArvanCloud, Liara, …).
- SMS/OTP provider (e.g. Kavenegar).
- Shipping carrier integration for Dastineh-managed pickup and delivery (Post, Tipax, courier) — API and pickup scheduling.
