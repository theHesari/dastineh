/* «حساب من» (/dashboard) — the owner's pick (2026-12-27), for an artist and for a buyer.
   Built only from kit pieces: header, Section (title in the margin), product cards, OrderList, VerifiedBadge, buttons, SideBand. */
(function () {
  const { icons: I, copy: C, data: D, ui: U, shell: X, landing: G } = window.DS;
  const A = C.account, a = D.artist;
  const mine = D.products.filter((p) => p.maker === a.name);

  // Account head: who you are, your craft and city, the badge; your two actions; sign out quietly at the end.
  const head = (artist) => `
    <header class="acc-head">
      <div class="acc-head__who">${artist ? `<img src="img/${a.photo}.webp" alt="">` : `<span class="acc-head__icon">${I.user}</span>`}
        <div><h1>${artist ? a.name : "لیلا"}</h1>${artist ? `<span class="caption">${a.craft} · ${a.city}</span>${U.badge()}` : ""}</div></div>
      <div class="acc-head__actions">${artist ? `<a class="btn btn--artist" href="#screens">${A.newWork}</a><a class="btn btn--ghost-artist" href="#screens">${A.myPage}${I.arrow}</a>` : ""}<button type="button" class="btn btn--text">${A.signOut}</button></div>
    </header>`;

  // src/components/OrderList: one row per order — number and date, what was in it, the total, the status as a toned pill
  // (the same words and tones as the admin orders). Shown to anyone who has ordered: buyers first, artists before «سفارش‌ها و درآمد».
  const S = C.admin.orderStatus, tone = { awaiting_payment: "warn", paid: "seal", shipped: "seal", delivered: "ok", cancelled: "off", returned: "off" };
  const fa = (n) => new Intl.NumberFormat("fa-IR", { useGrouping: false }).format(n), P = D.products;
  const orderList = (rows) => `<ul class="orders">${rows.map(([id, date, items, st]) => `<li class="orders__row">
      <div class="orders__what"><strong>${A.orderLine(fa(id), date)}</strong><span>${items.map((p) => p.title).join(A.listSeparator)}</span></div>
      <span class="orders__total"><bdi>${new Intl.NumberFormat("fa-IR").format(items.reduce((t, p) => t + p.price, 0))}</bdi> ${C.toman}</span>
      <span class="orders__pill" data-tone="${tone[st]}">${S[st]}</span></li>`).join("")}</ul>`;
  const buyerOrders = [[1006, "۶ دی ۱۴۰۵", [P[0], P[3]], "awaiting_payment"], [1004, "۳ دی ۱۴۰۵", [P[1]], "shipped"], [998, "۱۸ آذر ۱۴۰۵", [P[2]], "delivered"]];
  const artistOrders = [[1005, "۵ دی ۱۴۰۵", [P[4]], "paid"]];

  // src/features/dashboard/Dashboard (owner's pick 2026-12-27): margin sections, like the landings.
  const account = (artist) => X.frame(`حساب من · /dashboard · ${artist ? "هنرمند" : "خریدار"}`, `
    ${X.header(artist ? "artist" : "buyer")}<div class="acc">${head(artist)}
    ${artist ? `
      ${G.section(A.works, `<div class="strip__grid">${mine.map(U.productCard).join("")}</div>`)}
      ${G.section(A.story, `<p class="acc-story">${a.bio}</p><a class="btn btn--ghost-artist" href="#screens">${A.edit}${I.arrow}</a>`)}
      ${G.section(A.verify, `<div class="acc-verify"><p class="acc-status">${I.check}<span>${A.approved}</span></p></div>`)}
      ${G.section(A.myOrders, orderList(artistOrders))}
      ${G.section(A.orders, `<p class="caption">${A.ordersLater}</p>`)}` : `
      ${G.section(A.myOrders, orderList(buyerOrders))}
      ${G.section(A.basket, `<a class="btn btn--ghost" href="#screens">${A.basketLink}${I.arrow}</a>`)}`}
    </div>${artist ? "" : G.band("artist", [C.landing.buy.band[0], A.buyerNote, A.toSell], window.DS.screensBuyer.artistArt)}`);

  window.DS.screensAccount = { account };
})();
