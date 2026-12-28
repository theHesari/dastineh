# F-11 Artist onboarding and first work

**Status:** built (photo tips R9 and blur warning not built) · **Phase:** 3, story step Phase 6 · **Depends on:** F-03, F-10 · **Used by:** F-07, F-12, F-13, F-18

## 1. Summary
From «فروش را شروع کنید» to a published work in as few steps as possible. Sign-up asks only phone, code and name; the new artist then tells their story once («از هنرتان بگویید») and lands on «اولین کارتان را بگذارید», where four fields are required and everything else can wait. An artist must never need a tutorial or support call to publish their first work.

## 2. Definitions
- **sign-up** — first sign-in (F-10) for a new artist, plus their name.
- **story step** — `/dashboard/about`, «از هنرتان بگویید»: craft, city and the story of their work, shown once before the first work and editable later from the dashboard.
- **first work** — the add-work screen (`/dashboard/works/new`) shown right after the story step.
- **required fields** — one photo, title, price, category (from the fixed category list).
- **optional fields** — short description, materials, dimensions, stock, occasions, photo alt text (under «جزئیات بیشتر (اختیاری)»).
- **publish** — make a work public once the required fields are present (Technical Spec §6.1); there is no review step.

## 3. Users and entry points
- New artists, from «فروش را شروع کنید» on `/sell` (F-03) via `/sign-in?next=%2Fdashboard%2Fworks%2Fnew&side=artist` (F-10).
- Signed-in artists, from «کار تازه بگذارید» and «ویرایش معرفی» on the dashboard (F-12).

## 4. Requirements
- **F-11.R1** Sign-up MUST ask only for mobile number, verification code and name; the name is asked only after a correct code for a new number (Product Spec §C.2).
- **F-11.R2** After a correct code, a new artist MUST land on the story step (R14), then the plan step (F-17.R14), then the first-work screen, with no other step between (changed 2026-12-26: owner request; replaces "directly on the first-work screen") (changed 2026-12-28: plan step added, shown on the first-work screen until chosen; sign-in sends a new artist straight to `/dashboard/about` instead of redirecting from `/dashboard/works/new`, see F-17 §10).
- **F-11.R3** The first-work screen MUST be titled «اولین کارتان را بگذارید» (sub «فقط چهار مورد لازم است…»); once the artist has a work, the same screen is titled «کار تازه بگذارید» (sub `artist.form.subMore`). (changed 2026-12-27: second title for later works)
- **F-11.R4** Required fields MUST be one photo, a title, a price and a category chosen from the fixed category list; with these present the artist MUST be able to publish.
- **F-11.R5** All other fields MUST be optional, marked «(اختیاری)», and fillable later.
- **F-11.R6** Price input MUST accept Persian, Arabic-Indic or Latin digits, with or without separators, show the value as Toman with Persian digits on blur, and show the price error otherwise (`PriceInput`).
- **F-11.R7** Uploaded images MUST be validated by their real format (JPEG, PNG or WebP), up to 8 MB and 40 megapixels, and re-encoded to WebP (max 1600px), which strips location metadata (Technical Spec §5.5).
- **F-11.R8** The artist SHOULD be offered a photo alt-text field; when it is empty the title is used as the alt text (Technical Spec §2.6).
- **F-11.R9** Photo tips MAY be shown while uploading and MUST never be a required step (Brand Spec §10). Not built.
- **F-11.R10** The publish action «انتشار» is the only primary (`indigo`); no verse in these screens (Brand Spec §4 rule 3, §5 rule 2).
- **F-11.R11** Photo, signature and payout details MUST NOT be asked at sign-up (Product Spec §C.2, §C.6). Craft, city and story are asked once, in the story step (R14).
- **F-11.R12** After publishing, the artist lands on the dashboard with the success message «کارتان منتشر شد.»; the work appears in F-04/F-05 and on their artist page (F-07).
- **F-11.R13** Errors use icon + message and are tied to their field (`aria-invalid`, `aria-describedby`).
- **F-11.R14** The story step «از هنرتان بگویید» (`/dashboard/about`) MUST ask craft (required, ≤ 40 characters), city (optional, ≤ 60) and the story of their work (required, ≤ 1,200; paragraphs kept, runs of blank lines collapsed). One `indigo` primary («ذخیره و ادامه» the first time, «ذخیره‌ی معرفی» when editing); no verse. An artist without a story who opens the first-work screen is sent to the story step; an artist with a story is never sent back to it; they edit it from the dashboard (F-12.R11). Saving only ever changes the signed-in artist's own profile.
- **F-11.R15** Saving the story MUST show «معرفی‌تان ذخیره شد.»; the first time it leads to the first-work screen (where the plan step shows first, F-17.R14); when editing it always returns to the dashboard (F-12.R23). (changed 2026-12-28: editing no longer leads to the first-work screen when the artist has no works.)
- **F-11.R16** When publishing fails on any field, the form MUST keep what the artist entered, including an already accepted photo, so nothing is typed or uploaded twice.
- **F-11.R17** A photo over 8 MB MUST be refused in the browser, before upload, with the size error.
- **F-11.R18** Field limits: title ≤ 120 characters, description ≤ 2,000, materials, dimensions and alt text ≤ 200. Stock is 1 when left empty. Occasions are checkboxes from the occasion list, including occasions the team has switched off (F-18).
- **F-11.R19** Both screens MUST require sign-in (signed-out visitors go to `/sign-in?next=…&side=artist` and come back). Opening `/dashboard/about` does not create the artist profile — saving the story does (`saveAbout` → `ensureArtist`), so a buyer who looks and leaves stays a buyer; `/dashboard/works/new` redirects to `/dashboard/about` until there is a story. The artist always comes from the session, never from the form. (changed 2026-12-27: profile created on first save, not on first visit)
- **F-11.R20** Stock is optional (empty means one piece); anything other than a whole number 0–999 is refused with «موجودی را با یک عدد بین ۰ تا ۹۹۹ بنویسید.» and the optional section opens to show it — never silently replaced (Phase 7). Test: `validate.test.ts`.
- **F-11.R21** Picking a new photo MUST clear the server's earlier photo error under the field (`UploadDrop`), and a photo accepted on an earlier failed attempt is reused only if it is one of our own `/media/<uuid>.webp` files that still exists.

## 5. Use cases
- **F-11.UC1 (was UC-3)** Given a new visitor taps the "start selling" button, When they enter their phone, the verification code and their name, Then they tell their story (craft, city, a few sentences) and land on "add your first work".
- **F-11.UC2 (was UC-4)** Given an artist on "add your first work", When they add one photo, a title, a price and a category, Then they can publish; all other fields are optional and can be filled later.
- **F-11.UC3** Given an artist who types «۴۸۰۰۰۰» in price, When they leave the field, Then it shows «۴۸۰٬۰۰۰».

## 6. Acceptance criteria
- [x] F-11.R1, R2, R11, R14, UC1: sign-up → story → first-work screen, no verse on the story step, never sent back once the story exists (`e2e/onboarding.spec.ts`; `e2e/no-reload.spec.ts` artist journey).
- [x] F-11.R4, R5, UC2: publish with the four required fields, optional fields kept (`src/features/works/validate.test.ts`, `e2e/add-work.spec.ts`).
- [x] F-11.R6, UC3: `PriceInput.test.tsx` (Persian, Arabic-Indic, Latin; error on words).
- [x] F-11.R7: non-images, oversized and too-many-pixel images refused; output is WebP without metadata (`src/features/works/image.test.ts`, `e2e/add-work.spec.ts`).
- [x] F-11.R8: empty alt text falls back to the title (`src/api/createWork.test.ts`).
- [ ] F-11.R9: photo tips (not built).
- [ ] F-11.R10: one `indigo` primary, no `seal` primary, no verse on the first-work screen (e2e).
- [x] F-11.R12: work appears in search and on the artist page (`src/api/createWork.test.ts`, `e2e/add-work.spec.ts`); success message (`e2e/dashboard.spec.ts`).
- [x] F-11.R13: `Field.test.tsx`; missing fields and a non-image show errors tied to their fields (`e2e/add-work.spec.ts`).
- [x] F-11.R14: save/read, own profile only, empty/whitespace/over-long refused (`src/api/about.test.ts`).
- [x] F-11.R15: toast after saving, then the first-work screen (`e2e/onboarding.spec.ts`, `e2e/dashboard.spec.ts`).
- [x] F-11.R16: a server-side error keeps the entered values and photo (`e2e/add-work.spec.ts`).
- [x] F-11.R17: oversized photo refused right away (`e2e/add-work.spec.ts`).
- [ ] F-11.R18: field limits, stock default (not covered by a test).
- [x] F-11.R19: opening the story step keeps a buyer a buyer (`e2e/dashboard.spec.ts`, «F-11.R19: opening the story step…»); signed-out → sign-in with `side=artist` (`e2e/onboarding.spec.ts`); [ ] `/dashboard/works/new` → `/dashboard/about` without a story (not covered by a test).
- [x] F-11.R3: «اولین کارتان را بگذارید» for the first work (`e2e/onboarding.spec.ts`), «کار تازه بگذارید» once there are works (`e2e/dashboard.spec.ts`).
- [ ] F-11.R21: a new pick clears the server photo error (not covered by a test).
- [x] axe clean on `/dashboard/works/new` and `/dashboard/about` (`e2e/a11y.spec.ts`).

## 7. Copy keys
`artist.form.*` (title, sub, titleMore, subMore, photo, upload, chosen, photoHint, itemTitle, itemTitlePh, price, pricePlaceholder, priceError, category, categoryPh, more, optional, description, materials, dimensions, stock, occasions, alt, altHint, errors.*), `artist.alerts.success`, `common.buttons.publish`, `home.hero.startSelling`, `about.*` (title, sub, craft, craftPh, city, bio, bioHint, continue, save, saved, errors.*). Not used by the code: `artist.alerts.warning` (blurry photo), `artist.alerts.error`, `artist.form.moreBody`, `about.errors.city.required`. New copy still needed (translation-quality review): photo tips.

## 8. References
- Product Spec §C.1–§C.4, §C.6, UC-3, UC-4, Anti-goals · Brand Spec §3 (first product CTA, buttons), §8.1 (form spacing), §10, §11, §12 (kit screens «از هنرتان بگویید», «اولین کار») · Technical Spec §2.6, §5.5, §6.1.
- Code: `src/app/dashboard/works/new/page.tsx`, `src/app/dashboard/about/page.tsx`, `src/features/works/` (`WorkForm`, `OptionalFields`, `actions.ts`, `validate.ts`, `image.ts`), `src/features/about/` (`AboutForm`, `actions.ts`, `validate.ts`), `src/api/works.ts` (`createWork`), `src/api/artists.ts` (`ensureArtist`, `getOwnAbout`, `saveAbout`), `src/app/media/[file]/route.ts`, `src/components/PriceInput/`, `src/components/UploadDrop/`, `src/components/Field/`, `src/components/Alert/`, `src/copy/artist.ts`, `src/copy/about.ts`, `src/lib/money.ts`.
- Migrations: `db/migrations/001_catalog.sql`, `db/migrations/005_artist_story.sql`.

## 9. Open questions
- When are the profile photo and signature asked for, and is a drawn signature captured on screen or uploaded only?
- More than one photo per work: when, and what maximum count?
- Blur detection: `artist.alerts.warning` exists but nothing uses it. Keep the copy for a later check, or drop it?

## 10. Decisions and implementation notes
- (changed 2026-12-27) The artist profile is created when the story is first saved (`saveAbout` → `ensureArtist`; publishing a work also calls `ensureArtist`); opening the story step creates nothing. Craft and story are filled in the story step, city is optional.
- Category is a fixed list (`listCategories`), not free text; `artist.form.categoryPh` is «انتخاب کنید».
- Optional set: description, materials, dimensions, stock, occasions, photo alt text (answers the Product Spec §C.4 question; F-06 shows materials and dimensions).
- One photo per work for now: JPEG/PNG/WebP up to 8 MB and 40 megapixels, real format checked, re-encoded to WebP (max 1600px) which drops EXIF/GPS; stored on local disk (`uploads/`, served at `/media/<uuid>.webp`) until object storage is chosen.
- Works go live on publish, with no curation step; the team can hide a work later (F-18). The artist comes from the session, never the form.
- Blur warning: not built; `artist.alerts.warning` is unused.
- Story step (Phase 6, 2026-12-26): migration `005_artist_story.sql` adds `artists.photo_url` and limits `bio` to 1,200 characters.
