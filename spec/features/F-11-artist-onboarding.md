# F-11 Artist onboarding and first work

**Status:** partly built (form components and copy only) · **Phase:** 3 · **Depends on:** F-03, F-10 · **Used by:** F-07, F-12, F-13, F-18

## 1. Summary
From «فروش را شروع کنید» to a published work in as few steps as possible. Sign-up asks only name, phone and code, then lands straight on «اولین کارتان را بگذارید», where four fields are required and everything else can wait. An artist must never need a tutorial or support call to publish their first work.

## 2. Definitions
- **sign-up** — first sign-in (F-10) for a new artist, plus their name.
- **first work** — the add-work screen shown right after sign-up.
- **required fields** — photo (at least one), title, price, category.
- **optional fields** — everything else: short description, stock, materials, dimensions, more photos, profile details.
- **publish** — make a work public once the required fields are present (Technical Spec §6.1).

## 3. Users and entry points
- New artists, from «فروش را شروع کنید» on `/sell` (F-03) via sign-in (F-10).

## 4. Requirements
- **F-11.R1** Sign-up MUST ask only for name, mobile number and verification code (Product Spec §C.2).
- **F-11.R2** After a correct code, a new artist MUST land on the story step (R14) and then the first-work screen, with no other step between (owner request, 2026-12-26 — replaces "directly on the first-work screen").
- **F-11.R3** The first-work screen MUST be titled «اولین کارتان را بگذارید».
- **F-11.R4** Required fields MUST be at least one photo, a title, a price and a category; with these present the artist MUST be able to publish.
- **F-11.R5** All other fields MUST be optional, marked as optional, and fillable later.
- **F-11.R6** Price input MUST accept Persian, Arabic-Indic or Latin digits, with or without separators, show the value as Toman with Persian digits on blur, and show the price error otherwise (existing `PriceInput`).
- **F-11.R7** Uploaded images MUST be validated (type, size) and stripped of location metadata (Technical Spec §5.5).
- **F-11.R8** The artist SHOULD be prompted for photo alt text; a default is generated from the title (Technical Spec §2.6).
- **F-11.R9** Photo tips MAY be shown while uploading and MUST never be a required step (Brand Spec §10).
- **F-11.R10** The publish action «انتشار» is the only primary (`indigo`); no verse in these screens (Brand Spec §4 rule 3, §5 rule 2).
- **F-11.R11** Photo, signature and payout details MUST NOT be asked at sign-up (Product Spec §C.2, §C.6). Craft, city and story are asked once, in the story step (R14).
- **F-11.R14** The story step «از هنرتان بگویید» (`/dashboard/about`) MUST ask craft (required, ≤ 40 characters), city (optional, ≤ 60) and the story of their work (required, ≤ 1,200; paragraphs kept, runs of blank lines collapsed). One `indigo` primary «ذخیره و ادامه»; no verse. An artist with a story is never sent back to it; they edit it from the dashboard (F-12.R11). Saving only ever changes the signed-in artist's own profile.
- **F-11.R12** After publishing, the artist sees a success message; the work appears in F-04/F-05 and on their artist page (F-07).
- **F-11.R13** Errors use icon + message and are tied to their field (`aria-invalid`, `aria-describedby`).

## 5. Use cases
- **F-11.UC1 (was UC-3)** Given a new visitor taps the "start selling" button, When they enter their name, phone and the verification code, Then they tell their story (craft, city, a few sentences) and land on "add your first work".
- **F-11.UC2 (was UC-4)** Given an artist on "add your first work", When they add at least one photo, a title, a price and a category, Then they can publish; all other fields are optional and can be filled later.
- **F-11.UC3** Given an artist who types «۴۸۰۰۰۰» in price, When they leave the field, Then it shows «۴۸۰٬۰۰۰».

## 6. Acceptance criteria
- [ ] F-11.R1, R2, R11, UC1: sign-up → first-work screen with no extra step (e2e).
- [ ] F-11.R4, R5, UC2: publish enabled with exactly the four required fields (unit + e2e).
- [x] F-11.R6, UC3: `PriceInput.test.tsx` (Persian, Arabic-Indic, Latin; error on words).
- [ ] F-11.R7: rejected types/sizes; EXIF location removed (api test).
- [ ] F-11.R10: one `indigo` primary, no `seal` primary, no verse (e2e).
- [ ] F-11.R13: `Field` error wiring (`Field.test.tsx` covers the component).

## 7. Copy keys
`artist.form.*`, `artist.alerts.success`, `artist.alerts.warning`, `common.buttons.publish`, `home.hero.startSelling`. New copy needed (translation-quality review): name field label, description/stock/materials/dimensions labels, alt-text prompt, image type/size errors, photo tips.

## 8. References
- Product Spec §C.1–§C.4, §C.6, UC-3, UC-4, Anti-goals · Brand Spec §3 (first product CTA, buttons), §10, §11 · Technical Spec §2.6, §5.5, §6.1.
- Code: `src/components/PriceInput/`, `src/components/UploadDrop/`, `src/components/Field/`, `src/components/Alert/`, `src/copy/artist.ts`, `src/lib/money.ts`.

## 9. Open questions
- Category: fixed list (F-05/F-18) or free text (`artist.form.categoryPh` «مثلاً سفال» suggests free text)?
- Product Spec §C.4 lists description and stock but not materials or dimensions, which F-06 must show; `artist.form.moreBody` lists all four. Confirm the optional set.
- When are profile details and signature asked for, and is a drawn signature captured on screen or uploaded only?
- Does a newly published work go live immediately, or wait for curation (F-18)? Technical Spec §6.1 suggests immediately.
- `artist.alerts.warning` (blurry photo) exists, but no spec requires blur detection. Keep or drop?
- Image size limit and maximum photo count.

## 10. Decisions and implementation notes (Phase 3)
- The artist profile is created when a signed-in user opens «اولین کارتان را بگذارید» (`ensureArtist`); craft and city are optional until the profile step.
- Category from the fixed list; optional: description, materials, dimensions, stock, occasions, photo alt text.
- One photo per work for now: JPEG/PNG/WebP up to 8 MB, real format checked, re-encoded to WebP (max 1600px) which drops EXIF/GPS; stored on local disk (`uploads/`, served at `/media/<uuid>.webp`) until object storage is chosen.
- Works go live on publish; the artist comes from the session, never the form.

## 11. Phase 6 (2026-12-26)
- [x] F-11.R14: `src/api/about.test.ts` (save/read, own profile only, empty/whitespace/over-long refused); `e2e/onboarding.spec.ts` (sign-up → story → first work).
- Migration `005_artist_story.sql`: `artists.photo_url`, `bio` ≤ 1,200 characters.
