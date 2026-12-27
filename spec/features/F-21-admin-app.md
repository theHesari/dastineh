# F-21 Admin app

**Status:** built · **Phase:** 8 · **Depends on:** F-10, F-18 · **Used by:** the Dastineh team

## 1. Summary
The business side of Dastineh, on its own port and invisible from the public site (owner, 2026-12-27): how the business is doing — users, artists, works, orders, sales and Dastineh's income — what needs action, and the tools to act on orders, works and the team queues. The F-18 team queues moved here; together they are nine screens in one frame (`AdminShell`, `src/app/admin/layout.tsx`).

## 2. Definitions
- **admin app** — the same code started with `ADMIN_SITE=on` on its own port (dev `npm run admin` → 3001; production `npm run admin:start` → 3001; e2e: public 3100, admin 3101 from one build). Links from the admin to public pages (an artist, a work) open the public site at `NEXT_PUBLIC_SITE_URL` (default `http://localhost:3000`, `src/lib/publicUrl.ts`).
- **sold** — an order that is paid, shipped or delivered (not awaiting payment, cancelled or returned).
- **income** — Dastineh's commission on sold lines (`order_items.commission_pct`, taken from the artist's plan when the order is recorded: Studio 10%, Pro 4%, `src/lib/plans.ts`). Plan fees are not billed yet and are not counted.
- **role** (users list) — derived, not stored: «تیم دستینه» when `users.role = 'team'`, else «هنرمند» when the user has an artist profile, else «خریدار».

## 3. Users and entry points
- Team accounts only (`users.role = 'team'`, granted with `npm run team:add -- <mobile>`), at `http://<host>:3001/admin`. Sign-in is the usual phone sign-in (F-10) on the admin port.

## 4. Requirements
- **F-21.R1** On the admin port every page but `/admin/*` and `/sign-in` redirects to `/admin`; signed-out visitors go to sign-in and back; signed-in non-team users get the not-found page. On the public port `/admin/*` and the old `/team/*` answer exactly like a missing page (status 404, the not-found page). Development keeps a separate build folder (`.next-admin`) so both dev servers run side by side. (changed 2026-12-27: a visitor with no session or an expired one is "signed out" and goes to `/sign-in?next=<path and query>`; the proxy runs on every page and skips only assets (`_next/`, `media/`, `samples/`, `illustrations/`, `icon.svg`, `favicon.ico`); each admin page also calls `requireTeam`; links to public pages use `NEXT_PUBLIC_SITE_URL`.)
- **F-21.R2** Own frame (`AdminShell`, kit «مدیریت»): brand and side navigation (a scrolling row on phones) — overview, orders, artists, works, users, verification requests, reports, messages, occasions and featured works — and «خروج».
- **F-21.R3** Overview figures as one ruled row (`Ledger`, no cards), for a period of 7 days, 30 days (default) or all time chosen in place: users (new in the period), artists (verified), published works (hidden), orders not cancelled (awaiting payment), sales value of sold orders, Dastineh income. Money in Toman, Persian digits. (changed 2026-12-27: only new users, orders, sales and income follow the period (`?period=7|30|all`, links without a reload); total users, artists, verified, published and hidden works, and «در انتظار پرداخت» are all-time counts. With «همه» the new-users note is not shown.)
- **F-21.R4** «نیاز به اقدام»: open verification requests, reported works, open messages, each with a link to its queue.
- **F-21.R5** «رشد هفتگی»: the last eight weeks of new users, new works and orders (`WeekChart`, RTL: oldest on the right), with a table for screen readers.
- **F-21.R6** «آخرین رویدادها»: the latest sign-ups, new works, orders and reports, newest first. (changed 2026-12-27: the latest 8 events, each with who, what and a Solar Hijri date and time.)
- **F-21.R7** Every admin table is sortable and has one search box over its rows (Persian letters and spacing normalised). (changed 2026-12-27: every table is sortable (`aria-sort`); the search box (`SearchTable`, label «جست‌وجو») is only on orders (number, buyer, mobile, city, status), artists (name, craft, city), works (title, artist) and users (name, mobile, role); it matches Persian and Latin digits alike («۱۵» finds order 15). Date columns sort by time, not by the Persian text. No match: «موردی یافت نشد.».)
- **F-21.R8** Orders: every order newest first — number, buyer, city, items, total, status, date. The team moves an order one step (paid → shipped → delivered → returned) or cancels one awaiting payment; a stale screen changes nothing. (changed 2026-12-27: statuses are «در انتظار پرداخت», «پرداخت‌شده», «ارسال‌شده», «تحویل‌شده», «لغوشده», «مرجوع‌شده» (`common.orderStatus`). From awaiting payment the team can «ثبت پرداخت» (a payment received another way, until a gateway exists; sets `paid_at`) or «لغو سفارش»; then «ثبت ارسال», «ثبت تحویل», «ثبت مرجوعی». Paid, cancelled and returned ask for confirmation first. After a move a toast says «سفارش n: <status>»; on a stale screen it says the order had changed and the list refreshes. No orders: an empty state explains that orders appear at «پرداخت». The orders and users lists show at most the latest 500 rows.) Recording a payment («ثبت پرداخت») takes the ordered pieces out of stock in the same step; if any work no longer has enough, nothing changes and the team sees the stale-screen note (`src/api/orders.test.ts`). (changed 2026-12-27)
- **F-21.R9** Artists (craft, city, verified, plan, public works, sold value) and works (photo, artist, price, stock, status). A work can be featured or unfeatured, hidden or shown again; hiding removes it from the public site at once. (changed 2026-12-27: artist and work names link to their public pages in a new tab; work status reads «منتشرشده», «پیشنهادی» or «پنهان»; a hidden work offers only «نمایش دوباره»; hiding from «کارها» also closes the work's open reports (F-18.R4). The verification queue lists verified artists that have no request row as «تأیید شد», open requests first.)
- **F-21.R10** Users: name, mobile, role (team, artist, buyer), number of orders, joined. (changed 2026-12-27: newest first; role is derived (see §2); mobiles are visible to the team only, F-10.R8.)
- **F-21.R11** Dev and test databases carry fictional activity (`src/db/sample/business.ts`): 12 buyers, 22 orders over eight weeks in every status, two artists on Pro, open verification requests, reports and messages. (changed 2026-12-27: seeded by `seed()` → `seedBusiness()` on every reset — `npm run db:reset`, the e2e global setup and the vitest global setup — and only when `orders` is empty. Sample buyers use 0912… numbers; two verification requests (requested, reviewing), three reports on two works, five messages.)

## 5. Use cases
- **F-21.UC1** Given a team member on the admin port, When they open the overview, Then they see the figures for the last 30 days, three queues to act on, weekly growth and the latest activity.
- **F-21.UC2** Given a paid order, When the team presses «ثبت ارسال», Then it shows «ارسال‌شده».
- **F-21.UC3** Given a reported work, When the team hides it from «کارها», Then its public page answers 404.

## 6. Acceptance criteria
- [x] F-21.R1: public 404s and the not-found rewrite, proxy runs on pages only (`src/lib/path.test.ts`, `e2e/team.spec.ts`); admin port sign-in redirect with `next`, non-team not-found, other pages → `/admin` (`e2e/team.spec.ts`).
- [ ] F-21.R1: an expired session on the admin port goes to sign-in (not covered by a test).
- [x] F-21.R3–R6: figures, queues, chart and activity; period switch without reload (`e2e/admin.spec.ts`); sums of sold orders, per-line commission, eight weeks oldest first, activity newest first (`src/api/adminOverview.test.ts`).
- [ ] F-21.R3: which figures follow the period; «همه» hides the new-users note (not covered by a test).
- [x] F-21.R7: the works search box narrows the table (`e2e/admin.spec.ts`); verification table sorts with `aria-sort` (`e2e/team.spec.ts`).
- [ ] F-21.R7: digit matching and date sorting (not covered by a test).
- [x] F-21.R8, UC2: move a paid order to shipped (`e2e/admin.spec.ts`); record a payment after the confirm dialog, with the toast (`e2e/admin.spec.ts`).
- [ ] F-21.R8: stale move and cancel/return (not covered by a test).
- [x] F-21.R9, UC3: hide and show a work, public page 404 then 200; hiding a reported work closes its reports; a verified artist without a request is listed «تأیید شد» (`e2e/admin.spec.ts`).
- [x] F-21.R2: team actions and navigation without a reload (`e2e/no-reload.spec.ts`).
- [x] Axe on all nine admin screens (`e2e/a11y.spec.ts`).
- [x] F-21.R11: orders recorded with database prices and the plan's commission (`src/api/orders.test.ts`); sample orders feed the e2e order tests (`e2e/admin.spec.ts`).
- [ ] F-21.R10: users list and derived roles (not covered by a test).

## 7. Copy keys
`admin.brand`, `admin.nav.*`, `admin.navLabel`, `admin.periods.*`, `admin.periodLabel`, `admin.figures.*`, `admin.todo.*`, `admin.growth`, `admin.growthSeries.*`, `admin.activity`, `admin.events.*`, `admin.orders.*` (`cols`, `status` = `common.orderStatus`, `move`, `confirm`, `moved`, `stale`, `empty`), `admin.artists.*`, `admin.works.*`, `admin.users.*`, `admin.search`, `admin.empty`, `admin.signOut`; `verification.status.approved` (artists table), `team.columns.actions`; plus `team.*`, `verification.*`, `report.*`, `wish.team.*` for the moved queues (F-18).

## 8. References
- Kit «مدیریت» (Brand §12). Technical §10.7, §11 (`007_orders`). F-09.R12 (orders recorded at «پرداخت»). F-10.R8 (who sees phones).
- Code: `src/proxy.ts`, `next.config.ts`, `package.json` (`admin`, `admin:start`), `playwright.config.ts` (ports 3100/3101), `src/app/admin/` (layout + nine pages), `src/components/{AdminShell,Ledger,WeekChart,DataTable,ConfirmDialog}/`, `src/features/admin/` (`Overview`, `SearchTable`, `OrdersTable`, `CatalogTables`, `UsersTable`, `actions.ts`), `src/features/team/TeamPage.tsx`, `src/features/feedback/{confirm,toast}.ts`, `src/api/{adminOverview,adminLists,orders,verification}.ts`, `src/lib/{plans,publicUrl,digits,normalize}.ts`, `src/db/{seed.ts,seedBusiness.ts,sample/business.ts}`, `db/migrations/007_orders.sql`.
- Tests: `e2e/admin.spec.ts`, `e2e/team.spec.ts`, `e2e/a11y.spec.ts`, `e2e/no-reload.spec.ts`, `src/lib/path.test.ts`, `src/api/adminOverview.test.ts`, `src/api/orders.test.ts`.

## 9. Open questions
- Plan fees: bill monthly and count them in income once the wallet exists (F-17).
- Managing team members from the admin (today: `npm run team:add`).
- Gaps not built yet: an order detail page (address, lines, buyer contact); artist and user detail pages; export (CSV); an audit log of team actions (only verification keeps `updated_by`); paging beyond the latest 500 orders/users; replying to messages from the admin; plan-fee billing.

## 10. Decisions and implementation notes (Phase 8)
- (2026-12-27) One codebase, two ports: `ADMIN_SITE=on` switches the proxy to admin mode; no separate app or package.
- (2026-12-27) Until a payment gateway exists, the team records payments received another way by hand («ثبت پرداخت»).
- (2026-12-27) Only orders and users are capped (latest 500); artists and works lists are uncapped.
- (2026-12-27) A reset drops and rebuilds the schema (`src/db/reset.ts`), so sample business data lands on every reset; `seedBusiness` still skips itself when `orders` already has rows.
