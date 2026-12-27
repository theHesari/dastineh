# Dastineh (دستینه) — Product Specification

> What we build and why. No technical decisions here — see [Technical Spec](TECHNICAL-SPEC.md).
> Brand, voice and visual identity live in [Brand Spec](BRAND-SPEC.md).

Status: draft v0.2 · Last updated: 2026-12-27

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
| Curator / Admin («تیم دستینه» in the UI) | Dastineh team: signed-in users given the team role | Keep the catalog handmade-only and the platform trustworthy |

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
2. Shortcut entry points by **occasion** (e.g. یلدا، نوروز، هدیه) and by **space/type** (e.g. دکور خانه، زیورآلات). Occasions are seasonal; the Dastineh team switches them on and off (§G).
3. A small selection of works with the maker's name visible on each: works the team features lead, then the most recent (§G).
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

> Signature usage: product cards show the maker's **name**, followed by the verified icon (a rosette with a tick, named «دست‌ساز تأییدشده» for screen readers) when verified; product and artist pages show the icon with the words. The maker's **drawn signature** appears on their artist page and on product pages; if an artist has none, nothing stands in for it (owner, 2026-12-26: no Nastaliq name).

### B. Buyer discovery
Feature specs: F-04, F-05, F-06, F-07, F-19.
1. Search by free text; results show only published, handmade items.
2. Browse by category, occasion and space. Each live occasion has its own page with its verse (F-19).
3. Filter by price range and category at minimum.
4. Every product card shows: photo, title, price (Toman), maker's name · city, and the «دست‌ساز تأییدشده» (verified handmade) badge when the maker is verified.
5. A product page shows: photos, price, description, materials, dimensions, maker's profile link, delivery estimate, a quantity choice, and one primary "add to cart" action. (The delivery estimate waits for Dastineh-managed shipping, F-16.)
6. Empty or no-result states always suggest a next step (other occasions, related categories).

### C. Artist onboarding and selling
Feature specs: F-10, F-11, F-12.
1. The sell pitch is the seller process (§A.3.2): **صفحه‌تان را بسازید → کارتان را بگذارید → بررسی خودکار (به‌زودی)**, then published or reviewed by the team (changed 2026-12-26: owner request; replaces the three steps ending «سفارش‌ها را همین‌جا بگیرید»).
2. Sign-up asks only for what is needed to start (name, phone number, verification code). Before the first work, a new artist tells their story once: craft, city (optional) and a few sentences about their work («از هنرتان بگویید») (changed 2026-12-26: owner request, F-11.R14). Everything else is asked later, when needed.
3. Profile: display name, photo, short bio, city, craft, and a **signature** (drawn or uploaded) shown on the artist's page.
4. Add a product: photos, title, price, category (required); description, materials, dimensions, stock (optional, can be added later).
5. Artist dashboard: orders, products, earnings — nothing more in v1. Until online payment is live the account page («حساب من», `/dashboard`) shows works, the story and the verification request; the artist's orders and earnings wait (see Decisions log, 2026-12-25). Anyone who has placed an order (buyer or artist) also sees «سفارش‌های من»: their own orders with status, newest first (F-12.R21) (changed 2026-12-27: orders are recorded). A signed-in buyer who isn't an artist sees their orders, a link to the basket and an invitation to sell.
6. Payout details are requested only before the first payout, not at sign-up.

### D. Trust
Feature specs: F-13, F-14, F-15.
1. Verification is **optional**: any artist can list right away; artists who pass the sample review are **verified** by the Dastineh team; verified artists and their products carry the «دست‌ساز تأییدشده» badge.
   - **Evidence: a sample piece.** The artist requests verification and Dastineh's shipping picks up one sample; the team reviews it and returns it. Status shown to the artist: «در انتظار دریافت نمونه» → «در حال بررسی» → «تأیید شد» or a short reason it wasn't approved.
2. Buyers can leave a review after delivery. The review prompt asks what they liked as well as what could be better (copy in Brand Spec §3).
3. Users can report a listing that isn't handmade; reports go to the team's queue (§G).

### E. Cart and checkout
Feature specs: F-08, F-09.
1. The cart is one list with a quantity per work (photo, title, maker, unit price, quantity, line total), then the item count and total (changed 2026-12-26: owner request; replaces grouping by artist). No account is needed to fill it.
2. Checkout fits on as few steps as possible: address → payment → confirmation. Checkout needs sign-in; buyers keep up to 10 saved delivery addresses and pick one or add a new one. «پرداخت» asks for confirmation with the address and total first.
3. **Payments are not live in v1.** Tapping «پرداخت» (after confirming) records the order as «در انتظار پرداخت» (awaiting payment) with the address copied in and prices, titles and the artist's commission taken from the catalog, then leads to a dedicated, calm page (styled like the 404 page) explaining that online payment is coming soon, keeping the cart intact and offering a way back. If the order can't be recorded (e.g. a work is no longer available), the buyer stays on checkout with a short message and the basket refreshes (changed 2026-12-27: orders are recorded so the team can follow them in the admin app, F-09, F-21; replaces «No order is created»).
4. Prices are in Toman with Persian digits.

### F. Fees and shipping
Feature specs: F-16, F-17.
1. **Two plans** (changed 2026-12-26: owner decision; replaces the 15% commission). «استودیو»: 490,000 Toman a month + 10% per sale. «حرفه‌ای»: 1,490,000 Toman a month + 4% per sale (better above ~16.7M Toman of sales a month). Artists see the commission and their net amount on every order. Artists choose their plan in «حساب من» and may change it at any time: the new plan applies from that moment to new sales (recorded order lines keep their commission) and the monthly fee is counted by the day (changed 2026-12-27: owner decision, F-17.R12). New artists start on Studio. «حساب من» shows the artist's sales, commission, subscription and net (F-12.R22).
2. **Wallet and monthly settlement** (changed 2026-12-26: owner decision). Sales income collects in the artist's Dastineh wallet and is settled once a month; the monthly plan fee is deducted from the same wallet.
3. **Returns** (changed 2026-12-26: owner decision). Within 7 days of delivery if the work arrives damaged or not as described; the Dastineh courier collects it.
4. **Dastineh-managed shipping.** Dastineh arranges pickup from the artist and delivery to the buyer; the artist marks an order «آماده‌ی ارسال» and packs it — nothing more. Buyers see one delivery estimate and one tracking view.

### G. Team tools
Feature specs: F-18, F-21, F-20.
1. The Dastineh team works in a private admin app (`/admin`, served on its own port); on the public site it looks like a page that doesn't exist, and on the admin port anyone signed in who isn't on the team sees the same (changed 2026-12-27: the team area moved from `/team` to the admin app, F-21).
2. Team queues: verification requests (move an artist through the sample-review statuses, or record a reason), and listing reports (dismiss, hide the work, or show it again).
3. Curation: hide a work that isn't handmade, feature a few works on `/shop`, and switch occasions on or off. Featuring is never paid placement (Principle 3).
4. Business overview (F-21): new users, orders, sales and Dastineh's income for a chosen period, with a weekly chart and the latest activity. Dastineh's income = commission on sales + subscription (plan fees by the day), shown split (changed 2026-12-27: was commission only).
5. Lists (F-21): orders (move an order through its statuses, e.g. record a payment by hand until a gateway exists), artists (plan, verification, works, sales), works, users (role, orders), and buyers' requests and artists' questions («پیام‌ها», closed with a reply note; open and closed tabs). Long lists come in pages; orders, sales per artist, works and users download as CSV (changed 2026-12-27).
6. Detail pages (F-21, 2026-12-27): one order (buyer, address, lines with commission, history with who moved it, next steps), one artist (plan and plan history, verification, sales, commission, subscription and net, works, orders), one user (mobile, role, orders, team membership).
7. Team and accountability (F-21, 2026-12-27): the team adds members (by the mobile of someone who has signed in once) and removes them, never themselves; every team action and plan change is in the activity log; closed reports show how they ended and who closed them, and a dismissed one can be reopened.

---

## UI Description
- RTL Persian interface, mobile-first, generous white space.
- Visual identity, palette, type, logo, voice: see [Brand Spec](BRAND-SPEC.md).
- Prototypes: the UI kit (`ui-kit/`) has one screen per built page, using the same tokens and copy (Brand Spec §12).
- Sample catalog (development and tests only): fictional artists and their stories, with Unsplash photos credited in `public/samples/CREDITS.md`.

---

## Features and use cases
Every feature has its own spec with requirements (`F-XX.Rn`) and use cases (`F-XX.UCn`): see [features/README.md](features/README.md). Earlier use cases moved there: UC-1 → F-05.UC1, UC-2 → F-04.UC1, UC-3 → F-11.UC1, UC-4 → F-11.UC2, UC-5 → F-12.UC1, UC-6 → F-15.UC1; UC-0a–c → F-01.

## Decisions log
- 2026-12-25 — Fee model: commission per sale. Verification: sample review. Shipping: Dastineh-managed. Payments: not live in v1 (explanation page). Verification: optional badge. Commission: 15% (superseded 2026-12-26).
- 2026-12-26 — Fee model replaced (owner): two plans, Studio 490,000 Toman/month + 10% and Pro 1,490,000 Toman/month + 4% (supersedes the 15% commission). Settlement monthly via the Dastineh wallet, plan fee deducted from it. Returns: 7 days, damaged or not as described. Research: Basalam ~10% handicrafts, Etsy ~10% total, Amazon Handmade 15%, Trouva 16–20%, concept stores ~30%.
- 2026-12-25 — No orders until online payment is live (reviews, shipping, payouts wait; order records superseded 2026-12-27). Sign-in required at checkout.
- 2026-12-27 — Orders are recorded (supersedes «No orders until online payment is live» for order records only): «پرداخت» saves the order as awaiting payment, buyers see «سفارش‌های من», and the team follows orders in the admin app (F-21, own port; `/team` replaced by `/admin`). Reviews, shipping and payouts still wait for payments.
- 2026-12-27 — Plans chosen by artists (owner): each artist picks Studio or Pro in «حساب من» and may switch any time; the switch counts from that moment for new sales and the fee is prorated by the day; new artists start on Studio. Dastineh's income = commission + subscription (plan fees counted by the day from each artist's plan history; collected once the wallet exists). The admin gains order, artist and user pages, team management, an activity log, message replies, closed reports and CSV exports (F-21.R12–R19).
- 2026-12-26 — Owner requests: cart is one list with quantities (no grouping by artist); checkout keeps up to 10 saved addresses; artists tell their story before the first work (F-11.R14); `/sell` shows the seller process, reasons and terms; an artist without a drawn signature shows only their name (no Nastaliq stand-in).

## Open Questions
- Shipping carrier and pickup coverage (which cities at launch).
- Name conflict: a Basalam seller uses "dasteeneh"; trademark and domain availability (dastineh.ir / .com) to be confirmed.
