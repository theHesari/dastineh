# F-10 Sign-in

**Status:** partly built (works end to end; production sign-in blocked on an SMS provider) · **Phase:** 3 · **Depends on:** F-03 · **Used by:** F-09, F-11, F-12

## 1. Summary
Signing in at `/sign-in` with an Iranian mobile number and a one-time code — no password. A new number is asked for a name only after a correct code. There is no SMS provider yet, so only in development is the code shown on screen; production can never do this. Codes expire fast and requests and guesses are rate-limited.

## 2. Definitions
- **mobile number** — an Iranian mobile number, the account's only identifier, stored as `09xxxxxxxxx`.
- **one-time code** — a 5-digit code sent to the number (later by SMS) and entered to sign in.
- **dev mode** — the code shown on screen instead of sent: on only when `DEV_OTP=on` (set by `npm run dev`) and `NODE_ENV` is not `production`.
- **session** — the signed-in state after a correct code: a 30-day `dastineh_session` cookie.

## 3. Users and entry points
- Artists, from «فروش را شروع کنید» on `/sell` (F-03.UC1, `side=artist`); buyers, from «ادامه‌ی خرید» via `/checkout` (F-09); anyone, from the header «ورود» link. Any signed-in-only page sends visitors to `/sign-in?next=…`.

## 4. Requirements
- **F-10.R1** Sign-in MUST use an Iranian mobile number plus a one-time code (Technical Spec §4.3).
- **F-10.R2** A one-time code MUST expire within 2 minutes (Technical Spec §5.2).
- **F-10.R3** Code requests MUST be rate-limited per number and per IP (Technical Spec §5.2).
- **F-10.R4** In dev mode only, the code MUST be shown on screen instead of sent («حالت آزمایشی: کد شما … است.»).
- **F-10.R5** (changed 2026-12-26: `npm run dev` turns it on so sign-in works in development, 4cf3838) Dev mode MUST be off by default and impossible in a production build: it needs both `DEV_OTP=on` and `NODE_ENV !== "production"` (Technical Spec §4.3).
- **F-10.R6** A wrong code MUST show an error with icon and message, never color alone (Brand Spec §5 rule 7); the user can enter it again or request a new code («دریافت کد تازه»).
- **F-10.R7** Numbers and codes MUST be shown with Persian digits and bidi-isolated (Technical Spec §1.4).
- **F-10.R8** The phone number MUST be visible only to its owner and the Dastineh team (Technical Spec §5.3): the team sees it in the admin «کاربران» list and can search orders by the recipient's mobile (F-21). Artists and other buyers never see it. The header only learns whether someone is signed in. (changed 2026-12-27: the team sees phones in the admin; no artist-facing order view exists)
- **F-10.R9** All traffic over HTTPS (Technical Spec §5.1).
- **F-10.R10** No verse on sign-in (Brand Spec §4 rule 3); one primary action per screen.
- **F-10.R11** Sign-in MUST NOT depend on services blocked or unreliable in Iran (Technical Spec §4.1).
- **F-10.R12** Fields MUST have labels, keyboard access, visible focus and ≥ 44×44px targets (Technical Spec §2).
- **F-10.R13** A new number MUST be asked for a name only after a correct code («کد تأیید شد. این اولین ورود شماست. برای ساختن حساب، نامتان را بنویسید.», then «ساختن حساب»), so the form never reveals whether a number has an account.
- **F-10.R14** After sign-in the user MUST return to `next` when it is a same-site path, else `/`; anything else (other origins, `//`, backslashes, control characters) is replaced. The header «ورود» carries `next=<current path>` (not on `/` or `/sign-in`), and a signed-in-only page sends `/sign-in?next=<page>`, adding `side=artist` for `/dashboard/*` paths (`requireUser`). (changed 2026-12-27: header «ورود» returns to the current page; side=artist for artist pages) The header «ورود» link carries the current page with its query as `next` (so `/search?q=…` survives sign-in). (changed 2026-12-27)
- **F-10.R15** A signed-in user opening `/sign-in` MUST go to `next` if given, else `/dashboard`; the header shows «حساب من» (to `/dashboard`) instead of «ورود».
- **F-10.R16** Wrong guesses MUST be capped: 5 per code, 10 per number per hour, each attempt claimed atomically; a correct code is used once even if submitted twice.
- **F-10.R17** Codes and session tokens MUST be stored only as hashes; codes compared in constant time.
- **F-10.R18** The code step MUST offer «تغییر شماره» back to the phone step, and never claims a code was sent while there is no SMS provider («کد تأیید را وارد کنید.»).
- **F-10.R19** Sign-out («خروج») deletes the session and cookie and goes to `/` (on the dashboard, F-12).

## 5. Use cases
- **F-10.UC1** Given a development build with dev mode on, When a user enters their mobile number, Then the code appears on screen and entering it signs them in.
- **F-10.UC2** Given a production build, When anyone tries to turn dev mode on at runtime, Then no code is ever shown on screen.
- **F-10.UC3** Given a code issued more than 2 minutes ago, When the user enters it, Then it is rejected («زمان این کد تمام شده است. کد تازه بگیرید.») and they can request a new one.
- **F-10.UC4** Given a number that has hit its request limit, When another code is requested, Then it is refused («چند بار پشت سر هم کد خواستید. چند دقیقه‌ی دیگر دوباره امتحان کنید.») until the limit resets.
- **F-10.UC5** Given a wrong code, When the user submits it, Then they see «کد درست نیست. دوباره وارد کنید.» with an icon.

## 6. Acceptance criteria
- [x] F-10.R2, UC3: expired codes rejected (`src/api/auth.test.ts`, expiry set in the past; not a fake-clock check of the 2-minute value).
- [x] F-10.R3, UC4: per-number limit (`src/api/auth.test.ts`); [ ] per-IP limit (api test).
- [x] F-10.R4, R5: flag off → no code returned (`src/api/auth.test.ts`); [ ] production build never renders the code even with `DEV_OTP=on` (build test).
- [x] F-10.R6, UC5: error under the field with `aria-invalid`, then retry succeeds (`e2e/sign-in.spec.ts`); the icon comes from `Field`.
- [x] F-10.R12: axe clean on the phone step (`e2e/a11y.spec.ts`); [ ] code and name steps (e2e).
- [x] F-03.UC1: «فروش را شروع کنید» reaches a working sign-in (`e2e/onboarding.spec.ts`, `e2e/no-reload.spec.ts`).
- [x] Field errors are announced: `Field` gives every error `role="alert"` (Phase 7, `Field.test.tsx`).
- [x] F-10.R13: name step only after a correct code (`e2e/sign-in.spec.ts`, `src/api/auth.test.ts`).
- [x] F-10.R14: `next` kept for local paths, rejected otherwise (`src/features/auth/session.test.ts`, `e2e/sign-in.spec.ts`); header «ورود» returns to the page («F-10.R14: «ورود» in the header brings the buyer back…», `e2e/sign-in.spec.ts`); `side=artist` on `/dashboard/works/new` (`e2e/onboarding.spec.ts`).
- [ ] F-10.R8: phones only for the owner and the team (not covered by a test).
- [x] F-10.R15: signed-in header and `/sign-in` → `/dashboard` (`e2e/sign-in.spec.ts`).
- [x] F-10.R16: 5 tries per code, parallel guesses, 10 per hour, one sign-in for two correct submits (`src/api/auth.test.ts`).
- [x] F-10.R17: no raw code or token stored (`src/api/auth.test.ts`).
- [x] F-10.R19: sign-out without a reload (`e2e/no-reload.spec.ts`).

## 7. Copy keys
`auth.*` (title, phone, phonePlaceholder, sendCode, code, codePrompt, devCode, name, welcome, createAccount, confirm, changePhone, resend, signOut, errors.phone/rate/wrong/expired/tries/name), `common.nav.signIn`, `common.nav.account`.

## 8. References
- Product Spec §C.2, UC-3 · Brand Spec §3 (buttons), §4 rule 3, §5 rule 7, §8.1 (forms row) · Technical Spec §1.4, §2, §4.1, §4.3, §5.1–5.3, §7 (SMS provider: none yet).
- Code: `src/app/sign-in/page.tsx`, `src/features/auth/` (`SignInFlow.tsx`, `actions.ts`, `session.ts`, `AccountLink.tsx`), `src/api/auth.ts`, `src/lib/phone.ts`, `db/migrations/002_auth.sql`, `src/components/Field/`, `src/components/Alert/`.

## 9. Open questions
- SMS/OTP provider (Technical Spec open question; e.g. Kavenegar). **Production sign-in needs one before launch.**
- **Owner decision pending:** the per-number request limit plus "new code invalidates the old one" lets someone who knows a number keep its owner from signing in (request 3 codes every 10 minutes). Options: longer codes, not invalidating a code in its first minute, or per-device limits.

## 10. Decisions and implementation notes (Phase 3, 2026-12-25 — implementer's calls, unless noted)
- Phone formats: `09…`, `+98 9…`, `0098 9…`, `98 9…`, any digit system, spaces, dashes and invisible direction marks ignored; stored as `09xxxxxxxxx`.
- Code: 5 digits, 2-minute expiry, 5 wrong tries per code; a new request invalidates earlier codes. Rate limits: 3 requests per number / 10 min, 10 per IP / hour; wrong guesses capped at 10 per number per hour. The client IP is the rightmost `X-Forwarded-For` entry only when `TRUST_PROXY=1`.
- Session: 30 days, `dastineh_session` (httpOnly, SameSite=Lax, Secure in production); sign-out on the dashboard.
- Dev mode: code shown on screen only when `DEV_OTP=on` and `NODE_ENV !== "production"`; `npm run dev` sets it (2026-12-26). e2e runs a production build and writes a known code hash into the database.
- New numbers are asked for a name only after a correct code (no account enumeration); the name step is its own screen (2026-12-26). Primary is `indigo` on the artist path (`side=artist`), `seal` otherwise.
- Buyers sign in only at checkout (F-09, decided 2026-12-25).
- No SMS provider yet: the screen says «کد تأیید را وارد کنید.» and never claims a code was sent.
