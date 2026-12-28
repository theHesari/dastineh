/* «حساب من» (/dashboard) — the owner's pick (2026-12-27), for an artist and for a buyer.
   Built only from the v2 parts: header, margin sections, product cards, OrderList, VerifiedBadge, buttons, the band. */
(function () {
  const { icons: I, copy: C, data: D, ui: U, shell: X, v2: Q } = window.DS;
  const A = C.account, a = D.artist;
  const mine = D.products.filter((p) => p.maker === a.name).concat(C.v2.maryamMore, C.v2.extra[2]);

  // Account head: a square portrait (or the empty frame), who you are, your craft and city, the badge; your actions
  // (the one primary for an artist); sign out quietly at the end.
  const head = (artist) => `
    <div class="wrap"><header class="acc-head">
      <div class="acc-head__who"><span class="acc-head__photo">${Q.frame(artist ? a.photo : "", { sq: true, craft: "user" })}</span>
        <div><h1>${artist ? a.name : "لیلا"}</h1>${artist ? `<span class="t-caption quiet">${a.craft} · ${a.city}</span>${U.badge()}` : ""}</div></div>
      <div class="acc-head__actions">${artist ? `<a class="b b--pri" href="#screens">${A.newWork}</a><a class="b b--txt" href="#screens">${A.myPage}${I.arrow}</a>` : `<a class="b b--txt" href="#screens">${A.editName}</a>`}${U.button(A.signOut, "text")}</div>
    </header></div>`;

  // src/components/OrderList: one row per order — number and date, what was in it, the total, the status as a toned pill
  // (the same words and tones as the admin orders). Shown to anyone who has ordered: buyers first, artists before «سفارش‌ها و درآمد».
  const S = C.admin.orderStatus, tone = { awaiting_payment: "warn", paid: "seal", shipped: "seal", delivered: "ok", cancelled: "off", returned: "off" };
  const fa = (n) => new Intl.NumberFormat("fa-IR", { useGrouping: false }).format(n), P = D.products, money = new Intl.NumberFormat("fa-IR");
  // More than four orders: the list scrolls inside a box at most 480px tall, its column head on top (js/v2-row.js).
  const list = (rows) => `<ul class="orders">${rows.map(([id, date, titles, total, st]) => `<li class="orders__row">
      <div class="orders__what"><strong>${A.orderLine(fa(id), date)}</strong><span>${titles.join(A.listSeparator)}</span></div>
      <span class="orders__total"><bdi>${money.format(total)}</bdi> ${C.toman}</span>
      <span class="orders__pill" data-tone="${tone[st]}">${S[st]}</span></li>`).join("")}</ul>`;
  const OH = C.v2.ordersHead;
  const orderList = (rows) => rows.length > 4
    ? Q.scrollBox(C.v2.ordersBox, `<div class="orders__row sbox__head" aria-hidden="true">${OH.map((t) => `<span>${t}</span>`).join("")}</div>`, list(rows)) : list(rows);
  const row = (id, date, items, st) => [id, date, items.map((p) => p.title), items.reduce((t, p) => t + p.price, 0), st];
  const buyerOrders = [row(1006, "۶ دی ۱۴۰۵", [P[0], P[3]], "awaiting_payment"), row(1004, "۳ دی ۱۴۰۵", [P[1]], "shipped"), row(998, "۱۸ آذر ۱۴۰۵", [P[2]], "delivered"),
    row(991, "۲ آذر ۱۴۰۵", [P[5], P[9]], "delivered"), row(987, "۲۴ آبان ۱۴۰۵", [P[3]], "returned"), row(980, "۹ آبان ۱۴۰۵", [P[7]], "delivered"),
    row(972, "۲۰ مهر ۱۴۰۵", [P[6]], "cancelled"), row(965, "۳ مهر ۱۴۰۵", [P[8], P[1]], "delivered")];
  const artistOrders = [row(1005, "۵ دی ۱۴۰۵", [P[4]], "paid")];

  // src/features/plan/PlanPicker: both plans side by side; the current one in a sand frame with a check, the other
  // offers the switch (it asks first — planConfirm below). One line on how a change is counted.
  const P2 = C.ops.plan, fee = { studio: 490000, pro: 1490000 }, pct = { studio: "۱۰٪", pro: "۴٪" };
  const plans = (current = "studio") => `<div class="my-plans"><ul>${Object.entries(P2.names).map(([k, n]) => `
    <li class="my-plan" ${k === current ? "data-current" : ""}><strong>${n}</strong><span class="my-plan__fee">${P2.monthly(money.format(fee[k]))}</span><span class="my-plan__pct">${P2.commission(pct[k])}</span>
      ${k === current ? `<span class="my-plan__current">${I.check}${P2.current}</span>` : U.button(P2.switchTo(n), "outline")}</li>`).join("")}</ul>
    <p class="my-plan__pct">${P2.note}</p></div>`;
  // confirmAction({ title, body: note, confirm }) — the shared ConfirmDialog; then the toast.
  const planConfirm = () => `<div class="grid-auto adm-feedback"><div class="specimen cream stack"><span class="kit-label">${C.screen.states.confirm} · ${P2.title}</span>
    <div class="confirm" role="dialog" aria-label="${P2.confirm(P2.names.pro)}"><h3>${P2.confirm(P2.names.pro)}</h3><p>${P2.note}</p>
      <div class="row scr--sell">${U.button(P2.confirmYes)}${U.button(C.admin.confirm.cancel, "text")}</div></div></div>
    <div class="specimen stack"><span class="kit-label">${C.screen.states.toast}</span>
      <div class="toast" role="status">${I.check}<span>${P2.changed(P2.names.pro)}</span><button type="button" aria-label="${C.admin.close}">×</button></div></div></div>`;

  // «سفارش‌ها و درآمد» (src/components/Ledger): sales, commission, subscription, and the net = sales − commission − subscription.
  const F = C.ops.artist.figures, earned = [960000, 96000, 490000];
  const ledger = () => `<dl class="adm-ledger adm-ledger--4">${[F.sales, F.commission, F.subscription, F.net].map((k, i) =>
    `<div><dt>${k}</dt><dd><bdi>${money.format(i < 3 ? earned[i] : earned[0] - earned[1] - earned[2])}</bdi></dd></div>`).join("")}</dl>`;

  // src/features/dashboard/Dashboard (owner's pick 2026-12-27): margin sections, like the landings. Accent moments:
  // the logo and «کار تازه بگذارید» (artist); the buyer's page has only the logo, and the one band invites selling.
  const c9 = (body) => `<div class="c9 acc-body">${body}</div>`;
  const account = (artist) => X.frame(`حساب من · /dashboard · ${artist ? "هنرمند" : "خریدار"}`, `
    ${X.header(artist ? "artist" : "buyer")}<div class="acc">${head(artist)}
    ${artist ? `
      ${Q.rowSection(A.works, mine.map((p) => `<div class="acc-card">${Q.card(p)}<a class="b b--txt" href="#screens">${A.editWork}</a></div>`).join(""))}
      ${Q.section(A.story, c9(`<p class="t-body acc-story">${a.bio}</p><a class="b b--txt" href="#screens">${A.edit}${I.arrow}</a>`))}
      ${Q.section(A.verify, c9(`<p class="acc-status">${I.check}<span>${A.approved}</span></p>`))}
      ${Q.section([P2.title, P2.sub], c9(plans()))}
      ${Q.section(A.myOrders, c9(orderList(artistOrders)))}
      ${Q.section(A.orders, c9(`${ledger()}<p class="t-caption quiet">${A.ordersLater}</p>`))}` : `
      ${Q.section(A.myOrders, c9(orderList(buyerOrders)))}
      ${Q.section(A.basket, c9(`<a class="b b--txt" href="#screens">${A.basketLink}${I.arrow}</a>`))}`}
    </div>${artist ? "" : Q.band([C.landing.buy.band[0], A.buyerNote, A.toSell])}`, "desktop", { side: artist ? "artist" : "buyer" });

  window.DS.screensAccount = { account, planConfirm, orderList };
})();
