# F-21 Admin app

**Status:** built · **Phase:** 8 · **Depends on:** F-10, F-18 · **Used by:** the Dastineh team

## 1. Summary
The business side of Dastineh, on its own port and invisible from the public site (owner, 2026-12-27): how the business is doing — users, artists, works, orders, sales and Dastineh's income — what needs action, and the tools to act on orders, works and the team queues. The F-18 team screens moved here.

## 2. Definitions
- **admin app** — the same code started with `ADMIN_SITE=on` on its own port (dev `npm run admin` → 3001; production `npm run admin:start`).
- **sold** — an order that is paid, shipped or delivered (not awaiting payment, cancelled or returned).
- **income** — Dastineh's commission on sold lines (`order_items.commission_pct`: Studio 10%, Pro 4%). Plan fees are not billed yet and are not counted.

## 3. Users and entry points
- Team accounts only (`users.role = 'team'`, granted with `npm run team:add -- <mobile>`), at `http://<host>:3001/admin`.

## 4. Requirements
- **F-21.R1** On the admin port every page but `/admin/*` and `/sign-in` redirects to `/admin`; signed-out visitors go to sign-in and back; signed-in non-team users get the not-found page. On the public port `/admin/*` and the old `/team/*` answer exactly like a missing page (status 404, the not-found page). Development keeps a separate build folder (`.next-admin`) so both dev servers run side by side.
- **F-21.R2** Own frame (`AdminShell`, kit «مدیریت»): brand and side navigation (a scrolling row on phones) — overview, orders, artists, works, users, verification requests, reports, messages, occasions and featured works — and «خروج».
- **F-21.R3** Overview figures as one ruled row (`Ledger`, no cards), for a period of 7 days, 30 days (default) or all time chosen in place: users (new in the period), artists (verified), published works (hidden), orders not cancelled (awaiting payment), sales value of sold orders, Dastineh income. Money in Toman, Persian digits.
- **F-21.R4** «نیاز به اقدام»: open verification requests, reported works, open messages, each with a link to its queue.
- **F-21.R5** «رشد هفتگی»: the last eight weeks of new users, new works and orders (`WeekChart`, RTL: oldest on the right), with a table for screen readers.
- **F-21.R6** «آخرین رویدادها»: the latest sign-ups, new works, orders and reports, newest first.
- **F-21.R7** Every admin table is sortable and has one search box over its rows (Persian letters and spacing normalised).
- **F-21.R8** Orders: every order newest first — number, buyer, city, items, total, status, date. The team moves an order one step (paid → shipped → delivered → returned) or cancels one awaiting payment; a stale screen changes nothing.
- **F-21.R9** Artists (craft, city, verified, plan, public works, sold value) and works (photo, artist, price, stock, status). A work can be featured or unfeatured, hidden or shown again; hiding removes it from the public site at once.
- **F-21.R10** Users: name, mobile, role (team, artist, buyer), number of orders, joined.
- **F-21.R11** Dev and test databases carry fictional activity (`src/db/sample/business.ts`): 12 buyers, 22 orders over eight weeks in every status, two artists on Pro, open verification requests, reports and messages.

## 5. Use cases
- **F-21.UC1** Given a team member on the admin port, When they open the overview, Then they see the figures for the last 30 days, three queues to act on, weekly growth and the latest activity.
- **F-21.UC2** Given a paid order, When the team presses «ثبت ارسال», Then it shows «ارسال‌شده».
- **F-21.UC3** Given a reported work, When the team hides it from «کارها», Then its public page answers 404.

## 6. Acceptance criteria
- [x] F-21.R1: public 404s and the not-found rewrite (`src/lib/path.test.ts`, `e2e/team.spec.ts`); admin port sign-in redirect, non-team not-found, other pages → `/admin` (`e2e/team.spec.ts`).
- [x] F-21.R3–R6: figures, queues, chart and activity; period switch without reload (`e2e/admin.spec.ts`); sums and order of weeks (`src/api/adminOverview.test.ts`).
- [x] F-21.R8: move a paid order to shipped (`e2e/admin.spec.ts`).
- [x] F-21.R9: hide and show a work, public page 404 then 200 (`e2e/admin.spec.ts`).
- [x] Axe on every admin screen (`e2e/a11y.spec.ts`).

## 7. Copy keys
`admin.*`, plus `team.*`, `verification.*`, `report.*`, `wish.team.*` for the moved queues.

## 8. References
- Kit «مدیریت» (Brand §12). Technical §10.7, §11 (`007_orders`). F-09.R12 (orders recorded at «پرداخت»).
- Code: `src/proxy.ts`, `next.config.ts`, `src/app/admin/`, `src/components/{AdminShell,Ledger,WeekChart}/`, `src/features/admin/`, `src/api/{adminOverview,adminLists,orders}.ts`, `src/db/{seedBusiness.ts,sample/business.ts}`.

## 9. Open questions
- Plan fees: bill monthly and count them in income once the wallet exists (F-17).
- Managing team members from the admin (today: `npm run team:add`).
