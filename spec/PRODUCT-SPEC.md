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
1. Hero: the artist verse as headline on a white page (same air as `/shop`), and one primary action «فروش را شروع کنید» (`indigo`).
2. The seller process as a flow, not numbers: make your page → add your work → automatic check (AI, «به‌زودی») → published, or reviewed by the Dastineh team who decide.
3. Why Dastineh, in three short points: no ads (work is seen on its merit), the optional verified badge via a sample piece, and Dastineh-managed shipping.
4. Terms and policies: the two plans, shipping, settlement, returns, publishing and review (F-17).
5. A quiet link in the header to switch to the buyer side.

**A.4 Switching**
- Each landing's header has a switch link; using it updates the remembered choice and opens the other landing.

Feature specs: F-01 (chooser), F-02 (buyer landing), F-03 (artist landing).

> Signature usage: product cards show the maker's **name** plus the «دست‌ساز تأییدشده» seal when verified. The maker's **drawn signature** appears on their artist page and on product pages; if an artist has none, nothing stands in for it (owner, 2026-12-26: no Nastaliq name).

### B. Buyer discovery
Feature specs: F-04, F-05, F-06, F-07.
1. Search by free text; results show only published, handmade items.
2. Browse by category, occasion and space.
3. Filter by price range and category at minimum.
4. Every product card shows: photo, title, price (Toman), maker's name · city, and the «دست‌ساز تأییدشده» (verified handmade) badge when the maker is verified.
5. A product page shows: photos, price, description, materials, dimensions, maker's profile link, delivery estimate, and one primary "add to cart" action.
6. Empty or no-result states always suggest a next step (other occasions, related categories).

### C. Artist onboarding and selling
Feature specs: F-10, F-11, F-12.
1. The sell pitch is three steps: **صفحه‌تان را بسازید · کارتان را بگذارید · سفارش‌ها را همین‌جا بگیرید** (exact copy in Brand Spec §3).
2. Sign-up asks only for what is needed to start (name, phone number, verification code). Everything else is asked later, when needed.
3. Profile: display name, photo, short bio, city, craft, and a **signature** (drawn or uploaded) shown on the artist's page.
4. Add a product: photos, title, price, category (required); description, materials, dimensions, stock (optional, can be added later).
5. Artist dashboard: orders, products, earnings — nothing more in v1.
6. Payout details are requested only before the first payout, not at sign-up.

### D. Trust
Feature specs: F-13, F-14, F-15.
1. Verification is **optional**: any artist can list right away; artists who pass the sample review are **verified** by the Dastineh team; verified artists and their products carry the «دست‌ساز تأییدشده» badge.
   - **Evidence: a sample piece.** The artist requests verification and Dastineh's shipping picks up one sample; the team reviews it and returns it. Status shown to the artist: «در انتظار دریافت نمونه» → «در حال بررسی» → «تأیید شد» or a short reason it wasn't approved.
2. Buyers can leave a review after delivery. The review prompt asks what they liked as well as what could be better (copy in Brand Spec §3).
3. Users can report a listing that isn't handmade.

### E. Cart and checkout
Feature specs: F-08, F-09.
1. Cart groups items by artist.
2. Checkout fits on as few steps as possible: address → payment → confirmation.
3. **Payments are not live in v1.** Tapping «پرداخت» leads to a dedicated, calm page (styled like the 404 page) explaining that online payment is coming soon, keeping the cart intact and offering a way back. No order is created.
4. Prices are in Toman with Persian digits.

### F. Fees and shipping
Feature specs: F-16, F-17.
1. **Two plans.** «استودیو»: 490,000 Toman a month + 10% per sale. «حرفه‌ای»: 1,490,000 Toman a month + 4% per sale (better above ~16.7M Toman of sales a month). Artists see the commission and their net amount on every order.
2. **Wallet and monthly settlement.** Sales income collects in the artist's Dastineh wallet and is settled once a month; the monthly plan fee is deducted from the same wallet.
3. **Returns.** Within 7 days of delivery if the work arrives damaged or not as described; the Dastineh courier collects it.
4. **Dastineh-managed shipping.** Dastineh arranges pickup from the artist and delivery to the buyer; the artist marks an order «آماده‌ی ارسال» and packs it — nothing more. Buyers see one delivery estimate and one tracking view.

---

## UI Description
- RTL Persian interface, mobile-first, generous white space.
- Visual identity, palette, type, logo, voice: see [Brand Spec](BRAND-SPEC.md).
- Mockups: to be produced from the Brand Spec (next phase: design elements and components).

---

## Features and use cases
Every feature has its own spec with requirements (`F-XX.Rn`) and use cases (`F-XX.UCn`): see [features/README.md](features/README.md). Earlier use cases moved there: UC-1 → F-05.UC1, UC-2 → F-04.UC1, UC-3 → F-11.UC1, UC-4 → F-11.UC2, UC-5 → F-12.UC1, UC-6 → F-15.UC1; UC-0a–c → F-01.

## Decisions log
- 2026-12-25 — Fee model: commission per sale. Verification: sample review. Shipping: Dastineh-managed. Payments: not live in v1 (explanation page). Verification: optional badge. Commission: 15%.
- 2026-12-26 — Fee model replaced (owner): two plans, Studio 490,000 Toman/month + 10% and Pro 1,490,000 Toman/month + 4% (supersedes the 15% commission). Settlement monthly via the Dastineh wallet, plan fee deducted from it. Returns: 7 days, damaged or not as described. Research: Basalam ~10% handicrafts, Etsy ~10% total, Amazon Handmade 15%, Trouva 16–20%, concept stores ~30%.
- 2026-12-25 — No orders until online payment is live (reviews, shipping, payouts wait). Sign-in required at checkout.

## Open Questions
- Shipping carrier and pickup coverage (which cities at launch).
- Name conflict: a Basalam seller uses "dasteeneh"; trademark and domain availability (dastineh.ir / .com) to be confirmed.
