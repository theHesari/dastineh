# F-14 Reviews

**Status:** blocked — needs online payment and delivered orders (orders are recorded as awaiting payment, F-09.R12; the team can mark one «تحویل‌شده» in the admin, F-21.R8, but nothing offers a review); no review code, table or copy exists · **Phase:** after payments · **Depends on:** F-09, F-10, F-16 · **Used by:** F-06, F-07

## 1. Summary
After an order is delivered, the buyer can say what they thought of the work. The prompt asks what they liked as well as what could be better, so reviews help other buyers and are fair to the artist. It builds trust on both sides.

## 2. Definitions
- **review** — a buyer's comment on a work they received.
- **delivered** — the order state set by Dastineh-managed shipping (F-16) when the work reaches the buyer.
- **review prompt** — «از این کار بگویید: چه چیزش را دوست داشتید؟ چه چیزی بهتر می‌شد؟» (Brand Spec §3).

## 3. Users and entry points
- Buyers, after delivery of an order (entry point to be decided; see Open questions).
- Other buyers read reviews (where they are shown is open).

## 4. Requirements
- **F-14.R1** A buyer MAY leave a review only for a work from their own order, and only after it is delivered (F-16).
- **F-14.R2** The prompt MUST ask what they liked as well as what could be better, using the approved review prompt.
- **F-14.R3** Leaving a review MUST be optional and MUST NOT block anything else.
- **F-14.R4** Asking for a review MUST NOT turn into notification spam (Product Principle 3).
- **F-14.R5** No verse in the review form (Brand §4 rule 3).
- **F-14.R6** Dates on reviews in the Solar Hijri calendar with Persian digits (Tech §1.4).

## 5. Use cases
- **F-14.UC1** Given a buyer whose order was delivered, When they open the review prompt, Then they see «از این کار بگویید: چه چیزش را دوست داشتید؟ چه چیزی بهتر می‌شد؟» and can submit a review.
- **F-14.UC2** Given a buyer whose order is not delivered yet, When they look for a way to review it, Then none is offered.

## 6. Acceptance criteria
- [ ] F-14.R1, UC1–UC2: review offered only after delivery, only to the order's buyer.
- [ ] F-14.R2: prompt matches the approved copy (copy test).
- [ ] F-14.R4: at most the agreed number of review requests per order (see Open questions).
- [ ] F-14.R5: no verse on the review form (e2e).

## 7. Copy keys
None yet; the prompt is only in Brand Spec §3, not in `src/copy`. New copy needed (translation-quality review): review prompt key (wording approved in Brand Spec §3), form labels, submit action, thank-you message.

## 8. References
- Product Spec §D.2, §E.4, Principles 3 and 6 · Brand Spec §3 (review prompt), §4 rule 3 · Technical Spec §1.4.
- Code: none.

## 9. Open questions
- Is there a rating (stars or similar), or text only?
- Where are reviews shown: product page (F-06), artist page (F-07), or both?
- Can the artist reply? Can a review be edited or removed, and does the Dastineh team moderate them (F-18)?
- How is the buyer reminded to review without spam (one message? none?)

## 10. Decisions and implementation notes
- Blocked: v1 records orders as «در انتظار پرداخت» (F-09.R12) but takes no payment (Product Spec §E.4), and real delivery depends on F-16, so reviews can only start once payments go live. Nothing is built. (changed 2026-12-27: orders are now recorded; the `delivered` status exists in `orders.status`, set by the team by hand)
