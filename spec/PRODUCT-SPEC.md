# Dastineh (دستینه) — Product Specification

> What we build and why. No technical decisions here — see [Technical Spec](TECHNICAL-SPEC.md).
> Brand, voice and visual identity live in [Brand Spec](BRAND-SPEC.md).

Status: draft v0.1 · Last updated: 2026-12-25

---

## Product Overview

### What is this product
Dastineh is a Persian-language online marketplace where **independent artists sell handmade goods** directly to buyers. The name means *a signature* (and, in older Persian, *a bracelet*): every piece on Dastineh is signed by the person who made it.

### Why we are building it
- On general platforms (Divar, Basalam) handmade work is buried among mass-produced goods, ads and spam. Buyers can't trust what they see; artists can't be seen.
- Concept stores (e.g. Wabi Sabi) are trusted but narrow in style and priced out of reach for most buyers.
- Dastineh sits in between: **only handmade, only independent makers, every kind of craft, fair prices, no ads.**

### For whom is this product
| Role | Who | What they want |
|---|---|---|
| Buyer (خریدار) | Anyone shopping for a home piece, a gift, jewelry, an occasion (Yalda, Nowruz, a wedding) | Find the right handmade item quickly and trust that it is real |
| Artist (هنرمند) | Independent makers: ceramics, jewelry, textiles, leather, wood, glass, paper, etc. | Start selling in minutes, be seen, earn real money |
| Curator / Admin (ادمین) | Dastineh team | Keep the catalog handmade-only and the platform trustworthy |

### The "aha" moment (success definition)
Within seconds of landing on the homepage:
- a buyer feels **"I will find what I'm looking for here"**;
- an artist feels **"I can make real money here, and starting is easy."**

---

## Principles (apply to every feature)
1. **Simple journeys.** One goal per screen, one primary action per screen. Never turn a simple task into a challenge.
2. **Handmade only.** Nothing mass-produced, no resellers.
3. **No ads, no spam.** No banner ads, no paid placement disguised as results, no pop-ups, no notification spam.
4. **Broad, not everything.** Every craft category is welcome; the filter is *handmade by an independent maker*, not a house style.
5. **Fair prices.** The platform never feels like a luxury gallery.
6. **Trust on both sides.** Buyers trust the goods; artists trust the platform's fairness.

### Non-goals (for now)
- Clothing / fashion as a main focus (allowed, not featured).
- Second-hand, vintage, resale, or craft *supplies*.
- Auctions, bidding, or classifieds-style listings.

### Anti-goals (a failure even if it "works")
- The homepage looks like Basalam/Divar: crowded, ad-heavy, endless grid.
- The site feels like a boutique gallery with shocking prices.
- An artist needs a tutorial or support call to publish their first product.

---

## Functional Requirements (Product-Level)

### A. Chooser and the two landings
The root page asks one thing: buy or sell. Each visitor then gets a landing made for them, and Dastineh remembers the choice.

**A.1 Chooser (`/`)**
1. Two equal halves, each a door: **buyer** (Hafez verse + door button) and **artist** (Saadi verse + door button). Side by side on desktop, both visible without scrolling; stacked on mobile, buyer first. The one screen allowed two primary actions (see Brand Spec §5).
2. Choosing a door remembers the choice and opens that landing.
3. A returning visitor who has chosen before goes straight to their landing; the chooser is never shown to them again unless they switch.

**A.2 Buyer landing (`/shop`)**
1. Hero: the buyer verse as headline, a single search field as the primary action.
2. Shortcut entry points by **occasion** (e.g. یلدا، نوروز، هدیه) and by **space/type** (e.g. دکور خانه، زیورآلات). Occasions are seasonal and editable by admins.
3. A small, curated selection of works with the maker's name visible on each.
4. A quiet link in the header to switch to the artist side.

**A.3 Artist landing (`/sell`)**
1. Hero: the artist verse as headline, the three selling steps, and one primary action «فروش را شروع کنید» (`indigo`).
2. Why Dastineh, in three short points: no ads (work is seen on its merit), the optional verified badge via a sample piece, and Dastineh-managed shipping.
3. Fees stated plainly: joining and listing are free; 15% only when a piece sells.
4. A quiet link in the header to switch to the buyer side.

**A.4 Switching**
- Each landing's header has a switch link; using it updates the remembered choice and opens the other landing.

**Use cases**
- UC-0a: Given a first-time visitor on `/`, When they tap the buyer door, Then they land on `/shop`, and on their next visit `/` takes them straight to `/shop`.
- UC-0b: Given a visitor remembered as buyer, When they tap the header switch link, Then they land on `/sell`, and `/` now takes them to `/sell`.
- UC-0c: Given a visitor with a remembered choice, When they open `/shop` or `/sell` directly, Then that page shows (no forced redirect away from a page they asked for).

> Signature usage: product cards show the maker's **name** plus the «دست‌ساز تأییدشده» seal when verified. The maker's **drawn signature** appears on their artist page and on product pages; if an artist has none yet, their name is shown in its place.

### B. Buyer discovery
1. Search by free text; results show only published, handmade items.
2. Browse by category, occasion and space.
3. Filter by price range and category at minimum.
4. Every product card shows: photo, title, price (Toman), maker's name, and the «دست‌ساز تأییدشده» (verified handmade) badge when the maker is verified.
5. A product page shows: photos, price, description, materials, dimensions, maker's profile link, delivery estimate, and one primary "add to cart" action.
6. Empty or no-result states always suggest a next step (other occasions, related categories).

### C. Artist onboarding and selling
1. The sell pitch is three steps: **صفحه‌تان را بسازید · کارتان را بگذارید · سفارش‌ها را همین‌جا بگیرید** (exact copy in Brand Spec §3).
2. Sign-up asks only for what is needed to start (name, phone number, verification code). Everything else is asked later, when needed.
3. Profile: display name, photo, short bio, city, craft, and a **signature** (drawn or uploaded) shown on the artist's page.
4. Add a product: photos, title, price, category, short description, stock. Optional fields stay optional.
5. Artist dashboard: orders, products, earnings — nothing more in v1.
6. Payout details are requested only before the first payout, not at sign-up.

### D. Trust
1. Verification is **optional**: any artist can list right away; artists who pass the sample review are **verified** by the Dastineh team; verified artists and their products carry the «دست‌ساز تأییدشده» badge.
   - **Evidence: a sample piece.** The artist requests verification and Dastineh's shipping picks up one sample; the team reviews it and returns it. Status shown to the artist: «در انتظار دریافت نمونه» → «در حال بررسی» → «تأیید شد» or a short reason it wasn't approved.
2. Buyers can leave a review after delivery. The review prompt asks what they liked as well as what could be better (copy in Brand Spec §3).
3. Users can report a listing that isn't handmade.

### E. Cart and checkout
1. Cart groups items by artist.
2. Checkout fits on as few steps as possible: address → payment → confirmation.
4. **Payments are not live in v1.** Tapping «پرداخت» leads to a dedicated, calm page (styled like the 404 page) explaining that online payment is coming soon, keeping the cart intact and offering a way back. No order is created.
3. Prices are in Toman with Persian digits.

### F. Fees and shipping
1. **Commission per sale.** Joining and listing are free; Dastineh takes **15%** only when a piece sells. Artists see the commission and their net amount on every order.
2. **Dastineh-managed shipping.** Dastineh arranges pickup from the artist and delivery to the buyer; the artist marks an order «آماده‌ی ارسال» and packs it — nothing more. Buyers see one delivery estimate and one tracking view.

---

## UI Description
- RTL Persian interface, mobile-first, generous white space.
- Visual identity, palette, type, logo, voice: see [Brand Spec](BRAND-SPEC.md).
- Mockups: to be produced from the Brand Spec (next phase: design elements and components).

---

## Use Cases (Given / When / Then)

**UC-1 Buyer finds an occasion gift**
- Given a buyer lands on the homepage in Azar,
- When they tap «یلدا»,
- Then they see handmade items tagged for Yalda, each with price and maker, and can add one to the cart in at most 3 taps from the homepage.

**UC-2 Buyer search with no results**
- Given a buyer searches for a term with no matches,
- When the results page loads,
- Then they see a short, friendly message and at least two suggested next steps — never a dead end.

**UC-3 Artist starts selling**
- Given a new visitor taps the "start selling" button,
- When they enter their name, phone and the verification code,
- Then they land directly on "add your first work", with no other required step in between.

**UC-4 Artist publishes a first product**
- Given an artist on "add your first work",
- When they add at least one photo, a title, a price and a category,
- Then they can publish; all other fields are optional and can be filled later.

**UC-5 Payout details only when needed**
- Given an artist has received their first order,
- When earnings become payable,
- Then they are asked for payout details — and not before.

**UC-6 Reporting a non-handmade listing**
- Given a buyer suspects an item is mass-produced,
- When they tap "report",
- Then they choose a reason in one step and the listing is queued for admin review.

---

## Decisions log
- 2026-12-25 — Fee model: commission per sale. Verification: sample review. Shipping: Dastineh-managed. Payments: not live in v1 (explanation page). Verification: optional badge. Commission: 15%.

## Open Questions
- Shipping carrier and pickup coverage (which cities at launch).
- Name conflict: a Basalam seller uses "dasteeneh"; trademark and domain availability (dastineh.ir / .com) to be confirmed.
