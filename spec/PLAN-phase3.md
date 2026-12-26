# Phase 3 Implementation Plan — Sign-in, artist onboarding, dashboard (works)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Status:** done — merged 2026-12-25 (`748f284`). Since Phase 6 a story step (F-11.R14) comes before the first work.

**Goal:** An artist goes from `/sell` to a published work: phone sign-in with a one-time code (F-10), first work (F-11), and a dashboard listing their works (F-12, works only — orders and earnings wait for payments).

**Architecture:** Users, sessions and one-time codes in Postgres (migration `002_auth.sql`). Codes and session tokens are stored hashed. Session = httpOnly cookie. Server Actions in `src/features/auth|works` do all writes; components stay presentational (Tech §8). Photos are re-encoded with `sharp` to WebP (strips metadata) and stored under `uploads/`, served by a route handler.

**Tech Stack:** Phase 2 stack + `sharp` (already installed with Next).

**Spec:** F-10, F-11, F-12; Technical Spec §2, §4.3, §5, §8.

## Decisions (implementer's calls, owner may change — recorded in the feature specs)
- Phone: accepts `09…`, `+98 9…`, `0098 9…`, `98 9…` in any digit system, spaces/dashes ignored; stored as `09xxxxxxxxx`.
- Code: 5 digits, expires in 2 minutes, max 5 wrong tries per code. Rate limits: 3 code requests per number per 10 minutes, 10 per IP per hour.
- Dev mode: the code is shown on screen only when `DEV_OTP=on` **and** `NODE_ENV !== "production"`. e2e (production build) inserts a known code into the test DB instead.
- Session: 30 days, cookie `dastineh_session` (httpOnly, SameSite=Lax, Secure in production); sign-out on the dashboard.
- Sign-up: phone first; for a new number the code screen also asks for a name (F-11.R1, no extra step). Coming from `/sell` creates the artist profile and lands on «اولین کارتان را بگذارید» (F-11.R2). Primary is `indigo` on the artist path, `seal` otherwise.
- Category from the fixed list (F-05 decision); optional fields: description, materials, dimensions, stock, occasions. One photo for now (more later); JPEG/PNG/WebP up to 8 MB, resized to max 1600px. Works go live on publish (Tech §6.1).
- Artist craft and city become optional (asked later with the profile, F-11.R11).

## Global Constraints
- All earlier constraints (PLAN.md, PLAN-phase2.md) apply, incl. 150 lines/file, copy only in `src/copy`, layers guardrail, WCAG AA, 44px, RTL, Persian digits.
- No verse on sign-in, onboarding or dashboard. Seller screens use `indigo` primaries only.
- New Persian strings: one translation-quality review batch before the gate.

## Review Focus
1. Phone typed as «۰۹۱۲ ۳۴۵ ۶۷۸۹», «+98 912…», «٠٩١٢…» → same user; landlines/short numbers rejected with the field error. → Task 1.
2. Expired code, 6th wrong try, reused code → rejected; a new code can be requested within limits. → Task 1.
3. Dashboard or add-work opened while signed out → sign-in with `next` back to it; `next` must be a local path (no open redirect). → Task 2.
4. Upload of a non-image, an oversized file or an image with GPS EXIF → rejected or stored without metadata. → Task 4.
5. Another artist's work id posted to the add/edit action → refused. → Task 4.

---

## Task 1: Auth core (schema, phone, codes, sessions)
**Files:** `db/migrations/002_auth.sql`, `src/lib/phone.ts`, `src/api/auth.ts`, tests beside them.
**Schema:** `users(id, phone unique, name, created_at)`, `otp_codes(phone, code_hash, expires_at, attempts, created_at, ip)`, `sessions(token_hash pk, user_id, expires_at)`; `artists.user_id unique null`, `artists.craft/city` nullable.
**Produces:** `normalizePhone(input: string): string | null`; `requestCode(phone, ip): Promise<{ ok: true; devCode?: string } | { ok: false; reason: "rate" | "phone" }>`; `verifyCode(phone, code, name?): Promise<{ ok: true; userId: string; isNew: boolean } | { ok: false; reason: "wrong" | "expired" | "tries" | "name" }>`; `createSession(userId): Promise<string>`; `getUserBySession(token): Promise<User | null>`; `deleteSession(token)`.
- [ ] Failing tests for Review Focus 1–2 plus: session round-trip; hashed storage (no raw code/token in DB).
- [ ] Implement → pass → commit `feat(F-10): auth core`.

## Task 2: Sign-in screens and session
**Files:** `src/app/sign-in/page.tsx`, `src/features/auth/{actions.ts,session.ts,SignInFlow.tsx}`, `src/components/OtpField/*`; `e2e/sign-in.spec.ts`.
- [ ] Failing e2e: phone → code (inserted in test DB) → signed in and redirected to `next`; wrong code shows icon + message and allows retry; new number asks for a name; `next=https://evil.example` falls back to `/`; dashboard while signed out → sign-in.
- [ ] Implement → pass → commit `feat(F-10): sign-in`.

## Task 3: Artist onboarding entry
**Files:** `src/api/artists.ts#ensureArtist`, `/sell` CTA → `/sign-in?next=/dashboard/works/new&side=artist`; e2e.
- [ ] Failing e2e (F-11.UC1): new number from `/sell` → name + code → lands on «اولین کارتان را بگذارید» with no other step; an `artists` row linked to the user exists.
- [ ] Implement → pass → commit `feat(F-11): artist onboarding entry`.

## Task 4: Add first work (and new works)
**Files:** `src/app/dashboard/works/new/page.tsx`, `src/features/works/{actions.ts,WorkForm.tsx,image.ts}`, `src/api/works.ts#createWork`, `src/app/media/[file]/route.ts`; tests (`image.test.ts`, `createWork` test, `e2e/add-work.spec.ts`).
- [ ] Failing tests: required photo/title/price/category; optional fields stored when given; price via `parseToman`; non-image / >8 MB rejected; EXIF GPS stripped; only the signed-in artist's own profile is used; published work appears on `/search` and the artist page (F-11.UC2).
- [ ] Implement → pass → commit `feat(F-11): add a work`.

## Task 5: Dashboard (works only)
**Files:** `src/app/dashboard/page.tsx`, `src/features/dashboard/*`; e2e.
- [ ] Failing e2e: signed-in artist sees their works and «کار تازه بگذارید» (`indigo`); success alert after publishing; sign-out ends the session; buyers (no artist profile) get a pointer to `/sell`.
- [ ] Implement → pass → commit `feat(F-12): dashboard works`.

## Task 6: Copy review, gate, final review, merge to main
- [ ] Translation-quality review of new strings; apply.
- [ ] a11y + layout e2e on `/sign-in`, `/dashboard`, `/dashboard/works/new`; `npm run verify`, build, full e2e.
- [ ] Update F-10/F-11/F-12 specs (decisions, status). Fresh final review; fix Critical/Important.
- [ ] Merge into `main`, run tests on `main`, push (remote pending the owner's choice).
