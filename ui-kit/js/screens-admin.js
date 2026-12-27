/* Admin app (port 3001, team accounts only): its own shell — brand, side navigation — then the work area.
   Operate mode: figures as a ledger, tables you can sort and search, actions as text buttons per row. */
(function () {
  const { icons: I, copy: C, data: D } = window.DS;
  const A = C.admin, O = C.ops, nav = A.nav;
  const fa = new Intl.NumberFormat("fa-IR");

  // src/components/AdminShell + features/team/TeamPage: brand, side nav, sign out; the page title, then its content.
  const shell = (label, current, body) => `
    <div class="frame frame--desktop"><div class="frame__label"><bdi dir="ltr">localhost:3001${label}</bdi></div><div class="frame__screen">
      <div class="adm">
        <aside class="adm__side"><span class="adm__brand">${I.seal(C.name)}<span>${A.brand}</span></span>
          <nav>${nav.map((n, i) => `<a href="#screens" ${i === current ? 'aria-current="page"' : ""}>${n}</a>`).join("")}</nav>
          <button type="button" class="btn btn--text">${A.signOut}</button></aside>
        <main class="adm__main">${body}</main>
      </div></div></div>`;

  // src/components/WeekChart: one group of three bars per week (newest at the start side), week ticks, a legend.
  const weeks = ["۶ دی", "۲۹ آذر", "۲۲ آذر", "۱۵ آذر", "۸ آذر", "۱ آذر"];
  const series = [[2, 1, 0, 2, 1, 0], [5, 3, 2, 6, 4, 1], [3, 0, 0, 0, 0, 0]];
  const chart = () => {
    const max = Math.max(1, ...series.flat()), gw = 560 / weeks.length, bw = Math.min(18, (gw - 12) / 3);
    return `<figure class="adm-chart"><svg viewBox="0 0 560 170" role="img" aria-label="${A.growth}">${weeks.map((w, i) => {
      const x0 = 560 - (i + 1) * gw + 6;
      return series.map((s, k) => { const h = Math.round((s[i] / max) * 130); return `<rect class="adm-chart__s${k}" x="${x0 + k * bw}" y="${140 - h}" width="${bw - 2}" height="${h}" rx="2"/>`; }).join("")
        + `<text x="${x0 + (3 * bw) / 2}" y="162" text-anchor="middle" class="adm-chart__tick">${w}</text>`;
    }).join("")}<line x1="0" y1="140.5" x2="560" y2="140.5" class="adm-chart__axis"/></svg>
      <figcaption class="adm-legend">${A.growthLegend.map((n, k) => `<span><i class="adm-chart__s${k}"></i>${n}</span>`).join("")}</figcaption></figure>`;
  };

  const overview = () => shell("/admin", 0, `
    <div class="adm__head"><h1>${A.overview}</h1><nav class="seg">${A.periods.map((p, i) => `<a href="#screens" ${i === 1 ? 'aria-current="true"' : ""}>${p}</a>`).join("")}</nav></div>
    <dl class="adm-ledger">${A.figures.map(([k, v, n], i) => [k, v, i === 5 ? O.income.split(...n) : n]).map(([k, v, n]) => `<div><dt>${k}</dt><dd><bdi>${v}</bdi></dd><dd class="adm-ledger__note">${n}</dd></div>`).join("")}</dl>
    <div class="adm-grid">
      <section><h2>${A.action}</h2><ul class="adm-todo">${A.actions.map(([n, t]) => `<li ${n === "۰" ? "data-zero" : ""}><strong>${n}</strong><span>${t}</span><a href="#screens">${A.go}${I.arrow}</a></li>`).join("")}</ul></section>
      <section><h2>${A.growth}</h2>${chart()}</section>
    </div>
    <section><h2>${A.activity}</h2><table class="adm-table"><tbody>${A.events.map(([w, e, t]) => `<tr><td><strong>${w}</strong></td><td>${e}</td><td class="adm-muted">${t}</td></tr>`).join("")}</tbody></table></section>`);

  // src/components/DataTable: sortable headers (↕), cells from the caller. sort=false for a column TanStack can't sort.
  // Every DataTable (and the plain detail tables) sits in a scroll box about 70% of the window tall, header row pinned.
  const table = (cols, rows, unsorted = []) => `<div class="table-scroll adm-scroll"><table class="adm-table"><thead><tr>${cols.map((c, i) =>
    `<th>${unsorted.includes(i) ? c : `<button type="button" class="sort">${c} <span aria-hidden="true">↕</span></button>`}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>`;
  // src/features/admin/SearchTable: one rounded search box over the row text, no button.
  const tools = `<div class="adm-search">${I.search}<input type="search" placeholder="${A.search}" aria-label="${A.search}"></div>`;
  const pill = (text, tone) => `<span class="adm-pill" ${tone ? `data-tone="${tone}"` : ""}>${text}</span>`;
  const btns = (labels) => `<div class="adm-actions">${labels.map((l) => `<button type="button" class="btn btn--text">${l}</button>`).join("")}</div>`;
  const page = (title, body) => `<h1>${title}</h1>${body}`;
  // app/admin/{orders,works,users}: the title, CSV exports (.adminTools, at the end) above the table, AdminPager under it.
  const listPage = (title, exports, body) => `<h1>${title}</h1><div class="adm-tools">${exports.map((l) => `<a class="btn btn--outline" href="#screens">${l}</a>`).join("")}</div>${body}`;
  // src/components/AdminPager: previous, «صفحه‌ی p از n», next (with an arrow); an empty slot where there is none.
  const pager = (n, total) => `<nav class="adm-pager" aria-label="${O.pager.label}">${n > 1 ? `<a href="#screens">${O.pager.prev}</a>` : "<span></span>"}
    <span>${O.pager.of(fa.format(n), fa.format(total))}</span>${n < total ? `<a href="#screens">${O.pager.next}${I.arrow}</a>` : "<span></span>"}</nav>`;

  const makers = [["مریم احمدی", "سفالگر", "لالجین", true, "studio", 2, 960000], ["علی رضایی", "مسگر", "کاشان", true, "pro", 4, 2240000], ["فاطمه ریگی", "سوزن‌دوز", "زاهدان", false, "studio", 2, 0], ["کاوه یزدانی", "سفالگر", "میبد", false, "studio", 3, 0], ["حمید صالحی", null, null, false, "studio", 1, 0]];
  const artists = () => shell("/admin/artists", 2, page(A.nav[2], `<div class="adm-wrap">${tools}
    ${table(A.artistCols, makers.map(([n, c, city, v, plan, w, sold]) => `<tr><td><a href="#screens">${n}</a></td><td>${c ?? "—"}</td><td>${city ?? "—"}</td>
      <td>${v ? pill(`${I.verified} ${A.approved}`, "seal") : "—"}</td><td>${A.plan[plan]}</td><td>${fa.format(w)}</td><td><bdi>${fa.format(sold)}</bdi></td></tr>`).join(""))}</div>`));

  const works = () => shell("/admin/works", 3, listPage(A.nav[3], [O.exports.works], `<div class="adm-wrap">${tools}
    ${table(A.workCols, D.products.slice(0, 6).map((p, i) => {
      const featured = i === 0, hidden = i === 5;
      return `<tr><td><span class="adm-work"><img src="img/${p.img}.webp" alt=""><a href="#screens">${p.title}</a></span></td><td>${p.maker}</td><td><bdi>${fa.format(p.price)}</bdi></td><td>${fa.format([8, 8, 1, 8, 2, 0][i])}</td>
      <td>${hidden ? pill(A.status.hidden, "off") : featured ? pill(A.status.featured, "seal") : pill(A.status.public)}</td>
      <td>${btns(hidden ? [A.show] : [featured ? A.unfeature : A.feature, A.hide])}</td></tr>`;
    }).join(""), [4, 5])}</div>${pager(1, 4)}`));

  const ordersEmpty = () => shell("/admin/orders", 1, page(A.nav[1], `<div class="empty-state on-sand"><p>${A.ordersEmpty}</p></div>`));

  // src/features/admin/OrdersTable: newest first; the status as a toned pill; the next move(s) as text buttons.
  const tone = { awaiting_payment: "warn", paid: "seal", shipped: "seal", delivered: "ok", cancelled: "off", returned: "off" };
  // src/api/adminLists NEXT_STATUS: a waiting order is either paid (recorded by the team) or cancelled.
  const next = { awaiting_payment: ["paid", "cancelled"], paid: ["shipped"], shipped: ["delivered"], delivered: ["returned"] };
  const orderRows = [[1006, "سارا محمدی", "تهران", 3, 1350000, "awaiting_payment", "۶ دی ۱۴۰۵"], [1005, "لیلا کریمی", "شیراز", 1, 1850000, "paid", "۵ دی ۱۴۰۵"], [1004, "رضا موسوی", "اصفهان", 2, 780000, "shipped", "۳ دی ۱۴۰۵"],
    [1003, "مهسا تهرانی", "رشت", 1, 450000, "delivered", "۱ دی ۱۴۰۵"], [1002, "امید نیکو", "مشهد", 1, 960000, "returned", "۲۸ آذر ۱۴۰۵"], [1001, "سارا محمدی", "کرج", 2, 720000, "cancelled", "۲۵ آذر ۱۴۰۵"],
    [1000, "نیلوفر امینی", "تبریز", 1, 390000, "delivered", "۲۳ آذر ۱۴۰۵"], [999, "بهرام قاسمی", "یزد", 2, 1810000, "delivered", "۲۰ آذر ۱۴۰۵"], [998, "لیلا کریمی", "شیراز", 1, 960000, "delivered", "۱۸ آذر ۱۴۰۵"]];
  const orders = () => shell("/admin/orders", 1, listPage(A.nav[1], [O.exports.orders, O.exports.sales], `<div class="adm-wrap">${tools}
    ${table(A.orderCols, orderRows.map(([id, who, city, n, total, st, date]) => `<tr><td><bdi>${fa.format(id).replace(/٬/g, "")}</bdi></td><td>${who}</td><td>${city}</td><td>${fa.format(n)}</td><td><bdi>${fa.format(total)}</bdi></td>
      <td>${pill(A.orderStatus[st], tone[st])}</td><td>${date}</td><td>${btns((next[st] ?? []).map((to) => A.move[to]))}</td></tr>`).join(""), [7])}</div>${pager(2, 7)}`));

  // OrdersTable's Move: «ثبت پرداخت», «لغو سفارش» and «ثبت مرجوعی» ask first (ConfirmDialog, title only); every move
  // ends in a toast that names the order and its new status.
  const ordersFeedback = () => `<div class="grid-auto adm-feedback">
    <div class="specimen sand stack"><span class="kit-label">${C.screen.states.confirm} · ${A.move.cancelled}</span>
      <div class="confirm" role="dialog" aria-label="${A.confirm.cancelled(fa.format(1006).replace(/٬/g, ""))}"><h3>${A.confirm.cancelled(fa.format(1006).replace(/٬/g, ""))}</h3>
        <div class="row"><button type="button" class="btn btn--primary">${A.confirm.yes}</button><button type="button" class="btn btn--text">${A.confirm.cancel}</button></div></div></div>
    <div class="specimen stack"><span class="kit-label">${C.screen.states.toast} · ${A.move.shipped}</span>
      <div class="toast" role="status">${I.check}<span>${A.moved(fa.format(15), A.orderStatus.shipped)}</span><button type="button" aria-label="${A.close}">×</button></div></div></div>`;

  // src/features/admin/Overview: the kit shows «۳۰ روز»; with «همه» the users figure drops its «نفر تازه» note.
  window.DS.screensAdmin = { overview, artists, works, orders, ordersEmpty, ordersFeedback, shell, table, tools, pill, btns, page, listPage, pager, tone, next };
})();
