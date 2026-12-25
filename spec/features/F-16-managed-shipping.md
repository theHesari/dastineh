# F-16 Managed shipping

**Status:** planned — blocked until online payment (no orders in v1) · **Phase:** after payments · **Depends on:** F-09, F-12 · **Used by:** F-03, F-06, F-13, F-14, F-17

## 1. Summary
Dastineh arranges pickup from the artist and delivery to the buyer. The artist only marks an order «آماده‌ی ارسال» and packs it. The buyer sees one delivery estimate and one tracking view, whoever the carrier is.

## 2. Definitions
- **managed shipping** — pickup and delivery arranged by Dastineh, not by the artist.
- **ready to ship** — the artist's mark «آماده‌ی ارسال» on an order, meaning it is packed and can be picked up.
- **pickup** — the courier collecting a packed order (or a verification sample, F-13) from the artist.
- **delivery estimate** — the one expected-delivery statement a buyer sees.
- **tracking view** — the one place a buyer follows their order until delivery.
- **delivered** — the final state; it unlocks reviews (F-14).

## 3. Users and entry points
- Artists, from an order in their dashboard (F-12).
- Buyers, from the product page estimate (F-06) and their order's tracking view.

## 4. Requirements
- **F-16.R1** Dastineh MUST arrange pickup from the artist and delivery to the buyer.
- **F-16.R2** The artist's only shipping tasks are packing and marking the order «آماده‌ی ارسال»; nothing more is asked of them.
- **F-16.R3** A buyer MUST see one delivery estimate on the product page (Product §B.5) and on their order.
- **F-16.R4** A buyer MUST have one tracking view per order, independent of the carrier used.
- **F-16.R5** The same pickup service collects and returns verification samples (F-13).
- **F-16.R6** The buyer's address and phone MUST be visible only to the buyer and, as needed for the order, to the other party (Tech §5.3).
- **F-16.R7** Dates and estimates in the Solar Hijri calendar with Persian digits (Tech §1.4).
- **F-16.R8** Carrier integrations MUST be reachable from Iran (Tech §4.1).

## 5. Use cases
- **F-16.UC1** Given an artist with a new order, When they pack it and mark it «آماده‌ی ارسال», Then a pickup is arranged with no further step from them.
- **F-16.UC2** Given a buyer with an order on its way, When they open their order, Then they see one delivery estimate and one tracking view.

## 6. Acceptance criteria
- [ ] F-16.R2, UC1: one action on the order moves it to ready to ship (e2e).
- [ ] F-16.R3: product page shows one delivery estimate (e2e).
- [ ] F-16.R4, UC2: one tracking view per order (e2e).
- [ ] F-16.R6: address hidden from users outside the order (api test).

## 7. Copy keys
`sell.why[2]` (the shipping reason on F-03). New copy needed (translation-quality review): «آماده‌ی ارسال» as a key (wording approved in Product Spec §F.2), tracking states, delivery-estimate line.

## 8. References
- Product Spec §A.3, §B.5, §D.1, §F.2, Open Questions · Technical Spec §1.4, §4.1, §5.3, Open Questions · Plan "Later phases", Phase 4.

## 9. Open questions
- Carrier (Post, Tipax, courier) and its API; pickup scheduling.
- Which cities have pickup at launch? What does an artist outside coverage see?
- Who pays shipping, and is it shown to the buyer before checkout (F-09)?
- How is the delivery estimate calculated, and what does the product page show before the buyer's address is known?
- Tracking states and which ones the artist also sees.
- v1 creates no orders (Product §E.4), so shipping for orders only starts once payments go live.
