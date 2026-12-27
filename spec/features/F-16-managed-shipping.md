# F-16 Managed shipping

**Status:** blocked — until online payment. Orders are recorded as awaiting payment (F-09.R12) and the team moves them by hand through «ارسال‌شده», «تحویل‌شده», «مرجوع‌شده» in the admin (F-21.R8); no courier, estimate or tracking exists. The decided policy is stated on `/sell` (F-03). · **Phase:** after payments · **Depends on:** F-09, F-12 · **Used by:** F-03, F-06, F-13, F-14, F-17

## 1. Summary
Dastineh arranges pickup from the artist and delivery to the buyer: «پیک دستینه» collects the work and brings it to the buyer. The artist only packs it and marks the order «آماده‌ی ارسال». The buyer sees one delivery estimate and one tracking view, whoever the carrier is. Within 7 days of delivery a buyer can return a work that arrived damaged or not as described; the courier collects it and brings it back to the artist. This policy is decided and shown on `/sell`; the shipping itself waits for payments.

## 2. Definitions
- **managed shipping** — pickup and delivery arranged by Dastineh, not by the artist.
- **Dastineh courier** — «پیک دستینه», who picks up from the artist and delivers to the buyer; the same courier carries verification samples (F-13) and returns.
- **ready to ship** — the artist's mark «آماده‌ی ارسال» on an order, meaning it is packed and can be picked up.
- **pickup** — the courier collecting a packed order (or a verification sample, F-13) from the artist.
- **delivery estimate** — the one expected-delivery statement a buyer sees.
- **tracking view** — the one place a buyer follows their order until delivery.
- **delivered** — the final state; it unlocks reviews (F-14) and starts the return window.
- **return window** — 7 days after delivery, for a work that arrived damaged or does not match its photos and description.

## 3. Users and entry points
- Artists, from an order in their dashboard (F-12); visitors, on the terms of the artist landing `/sell` (F-03).
- Buyers, from the product page estimate (F-06) and their order's tracking view.

## 4. Requirements
- **F-16.R1** Dastineh MUST arrange pickup from the artist and delivery to the buyer, by «پیک دستینه» (decided 2026-12-26, `sell.terms.items` «ارسال»).
- **F-16.R2** The artist's only shipping tasks are packing and marking the order «آماده‌ی ارسال»; nothing more is asked of them.
- **F-16.R3** A buyer MUST see one delivery estimate on the product page (Product §B.5) and on their order.
- **F-16.R4** A buyer MUST have one tracking view per order, independent of the carrier used.
- **F-16.R5** The same pickup service collects and returns verification samples (F-13).
- **F-16.R6** The buyer's address and phone MUST be visible only to the buyer and, as needed for the order, to the other party (Tech §5.3). Built so far: saved delivery addresses (F-09) are readable and deletable only by their owner; each order keeps a copy of the address; only the Dastineh team reaches it (the admin «سفارش‌ها» list shows the city and is searchable by the recipient's mobile; F-21). The buyer's «سفارش‌های من» shows no address, and artists see no order data.
- **F-16.R7** Dates and estimates in the Solar Hijri calendar with Persian digits (Tech §1.4).
- **F-16.R8** Carrier integrations MUST be reachable from Iran (Tech §4.1).
- **F-16.R9** A buyer MUST be able to return a work within 7 days of delivery if it arrived damaged or does not match its photos and description; «پیک دستینه» collects it from the buyer and brings it back to the artist (decided 2026-12-26, `sell.terms.items` «مرجوعی»; commission side in F-17.R2b).
- **F-16.R10** The artist landing `/sell` MUST state the shipping and returns policy (R1, R2, R9) in its terms (F-03, `SellTerms`).

## 5. Use cases
- **F-16.UC1** Given an artist with a new order, When they pack it and mark it «آماده‌ی ارسال», Then a pickup is arranged with no further step from them.
- **F-16.UC2** Given a buyer with an order on its way, When they open their order, Then they see one delivery estimate and one tracking view.
- **F-16.UC3** Given a buyer whose work arrived damaged, When they ask to return it within 7 days of delivery, Then «پیک دستینه» collects it and brings it back to the artist.

## 6. Acceptance criteria
- [x] F-16.R10: «ارسال» and «مرجوعی» terms on `/sell` (`e2e/landings.spec.ts`, `src/copy/copy.test.ts`).
- [x] F-16.R6 (addresses): another user's address is neither readable nor deletable (`src/api/addresses.test.ts`).
- [ ] F-16.R2, UC1: one action on the order moves it to ready to ship (e2e).
- [ ] F-16.R3: product page shows one delivery estimate (e2e).
- [ ] F-16.R4, UC2: one tracking view per order (e2e).
- [ ] F-16.R6: order address hidden from users outside the order (api test).
- [ ] F-16.R9, UC3: return within the window arranges a courier pickup (e2e).

## 7. Copy keys
`sell.why[2]` (the shipping reason on F-03), `sell.terms.items` («ارسال», «مرجوعی»), `verification.intro` (courier carries the sample). New copy needed (translation-quality review): «آماده‌ی ارسال» as a key (wording approved in Product Spec §F.2), tracking states, delivery-estimate line, return request.

## 8. References
- Product Spec §A.3, §B.5, §D.1, §F.2, Open Questions · Technical Spec §1.4, §4.1, §5.3, Open Questions · Plan "Later phases", Phase 4.
- Code: `src/copy/sell.ts`, `src/components/SellTerms/SellTerms.tsx`, `src/api/addresses.ts`, `src/api/orders.ts` (address copied onto the order), `db/migrations/007_orders.sql` (`orders.status`: shipped, delivered, returned), `src/features/admin/OrdersTable.tsx` (manual status steps).

## 9. Open questions
- Carrier behind «پیک دستینه» (Post, Tipax, own couriers) and its API; pickup scheduling.
- Which cities have pickup at launch? What does an artist outside coverage see?
- Who pays shipping (and return shipping), and is it shown to the buyer before checkout (F-09)?
- How is the delivery estimate calculated, and what does the product page show before the buyer's address is known?
- Tracking states and which ones the artist also sees.
- How does a buyer start a return, and who decides "damaged or not as described"?

## 10. Decisions and implementation notes
- (2026-12-26) Policy decided by the owner and shown on `/sell`: «پیک دستینه» picks up and delivers, the artist only packs; 7-day returns for a damaged work or one not as described, collected by the courier. The feature itself stays blocked.
- (changed 2026-12-27) v1 records orders as awaiting payment (F-09.R12) but takes no payment (Product §E.4), so shipping for orders starts only once online payment goes live. Until then the team's manual status steps in the admin (F-21.R8) stand in for tracking; the buyer sees the status in «سفارش‌های من» (F-12.R21).
