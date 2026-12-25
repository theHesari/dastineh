# F-10 Sign-in

**Status:** planned · **Phase:** 3 · **Depends on:** F-03 · **Used by:** F-09, F-11, F-12

## 1. Summary
Signing in with an Iranian mobile number and a one-time code — no password. There is no SMS provider yet, so in development mode only the code is shown on screen; production can never do this. Codes expire fast and requests are rate-limited.

## 2. Definitions
- **mobile number** — an Iranian mobile number, the account's only identifier.
- **one-time code** — a short code sent to the number (later by SMS) and entered to sign in.
- **dev mode** — a build-time flag, off by default, under which the code is shown on screen instead of sent.
- **session** — the signed-in state after a correct code.

## 3. Users and entry points
- Artists, from «فروش را شروع کنید» on `/sell` (F-03.UC1); anyone, from the header «ورود» link (`/sign-in`).

## 4. Requirements
- **F-10.R1** Sign-in MUST use an Iranian mobile number plus a one-time code (Technical Spec §4.3).
- **F-10.R2** A one-time code MUST expire within 2 minutes (Technical Spec §5.2).
- **F-10.R3** Code requests MUST be rate-limited per number and per IP (Technical Spec §5.2).
- **F-10.R4** In dev mode only, the code MUST be shown on screen instead of sent.
- **F-10.R5** Dev mode MUST be a build-time flag, off by default, and MUST be impossible to enable in production (Technical Spec §4.3).
- **F-10.R6** A wrong code MUST show an error with icon and message, never color alone (Brand Spec §5 rule 7); the user can enter it again or request a new code.
- **F-10.R7** Numbers and codes MUST be shown with Persian digits and bidi-isolated (Technical Spec §1.4).
- **F-10.R8** The phone number MUST be visible only to its owner and, where an order needs it, the other party (Technical Spec §5.3).
- **F-10.R9** All traffic over HTTPS (Technical Spec §5.1).
- **F-10.R10** No verse on sign-in (Brand Spec §4 rule 3); one primary action per screen.
- **F-10.R11** Sign-in MUST NOT depend on services blocked or unreliable in Iran (Technical Spec §4.1).
- **F-10.R12** Fields MUST have labels, keyboard access, visible focus and ≥ 44×44px targets (Technical Spec §2).

## 5. Use cases
- **F-10.UC1** Given a development build with dev mode on, When a user enters their mobile number, Then the code appears on screen and entering it signs them in.
- **F-10.UC2** Given a production build, When anyone tries to turn dev mode on at runtime, Then no code is ever shown on screen.
- **F-10.UC3** Given a code issued more than 2 minutes ago, When the user enters it, Then it is rejected and they can request a new one.
- **F-10.UC4** Given a number that has hit its request limit, When another code is requested, Then it is refused until the limit resets.
- **F-10.UC5** Given a wrong code, When the user submits it, Then they see «کد تأیید درست نیست.» with an icon.

## 6. Acceptance criteria
- [ ] F-10.R2, UC3: expiry at ≤ 2 minutes (unit with a fake clock).
- [ ] F-10.R3, UC4: per-number and per-IP limits (api test).
- [ ] F-10.R4, R5, UC1, UC2: production build never renders the code; flag defaults off (build test).
- [ ] F-10.R6, UC5: error alert with icon and `role="alert"` (unit + e2e).
- [ ] F-10.R12: axe clean on each step (e2e).
- [ ] F-03.UC1: «فروش را شروع کنید» reaches a working sign-in (e2e).

## 7. Copy keys
`common.nav.signIn`, `artist.alerts.error`. New copy needed (translation-quality review): mobile-number label and hint, code label, send-code and confirm buttons, request-new-code action, expired-code and rate-limit messages, dev-mode code notice.

## 8. References
- Product Spec §C.2, UC-3 · Brand Spec §3 (buttons), §4 rule 3, §5 rule 7 · Technical Spec §1.4, §2, §4.1, §4.3, §5.1–5.3, §7 (SMS provider: none yet).
- Code: `src/components/SiteHeader/` (links `/sign-in`), `src/components/SellPitch/` (links `/sign-in`), `src/components/Field/`, `src/components/Alert/`.

## 9. Open questions
- SMS/OTP provider (Technical Spec open question; e.g. Kavenegar).
- Rate-limit values (requests per number / per IP, window).
- Accepted number formats (`09…`, `+98…`, Persian/Arabic-Indic digits) — `parseToman` accepts three digit systems; same here?
- Code length.
- Session length and sign-out.
- Primary color: sign-in is reached from both sides — `indigo` from `/sell`, `seal` from the buyer header?
- Is sign-in required for buyers before checkout (F-09 open question)?
- Existing users vs. new: does the same screen ask for a name for new numbers (F-11.R1)?

## 10. Decisions and implementation notes (Phase 3, 2026-12-25 — implementer's calls)
- Phone formats: `09…`, `+98 9…`, `0098 9…`, `98 9…`, any digit system, spaces/dashes ignored; stored as `09xxxxxxxxx`.
- Code: 5 digits, 2-minute expiry, 5 wrong tries per code; a new request invalidates earlier codes. Rate limits: 3 requests per number / 10 min, 10 per IP / hour; wrong guesses capped at 10 per number per hour; attempts claimed atomically. Codes compared in constant time.
- **Owner decision pending:** the per-number request limit plus "new code invalidates the old one" lets someone who knows a number keep its owner from signing in (request 3 codes every 10 minutes). Options: longer codes, not invalidating a code in its first minute, or per-device limits.
- Codes and session tokens stored as SHA-256 hashes. Session: 30 days, `dastineh_session` (httpOnly, SameSite=Lax, Secure in production); sign-out on the dashboard.
- Dev mode: code shown on screen only when `DEV_OTP=on` and `NODE_ENV !== "production"`.
- New numbers are asked for a name only after a correct code (no account enumeration). Primary is `indigo` on the artist path (`side=artist`), `seal` otherwise.
- No SMS provider yet: the screen says «کد تأیید را وارد کنید.» and never claims a code was sent. **Production sign-in needs a provider before launch.**
