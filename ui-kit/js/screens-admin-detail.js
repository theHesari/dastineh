/* Admin detail pages: /admin/orders/[id] and /admin/artists/[id] (src/features/admin/OrderDetailView, ArtistOpsView).
   A back link, the heading with its status and next moves (or links), then facts, a ledger, timelines and plain tables. Sample rows. */
(function () {
  const { icons: I, copy: C, screensAdmin: S } = window.DS;
  const A = C.admin, O = C.ops;
  const fa = new Intl.NumberFormat("fa-IR"), id = (n) => fa.format(n).replace(/٬/g, "");
  const digits = (s) => s.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  const { shell, pill, btns } = S;

  // Shared detail pieces: back link; the head (title + muted line | the row's actions); facts; a titled section;
  // a plain table (no sorting) in the scroll box; a timeline of what | when | by whom.
  const back = (label) => `<a class="adm-back" href="#screens">${I.back}${label}</a>`;
  const head = (title, actions, sub = "") => `<div class="adm__head"><div><h1>${title}</h1>${sub ? `<p class="adm-muted">${sub}</p>` : ""}</div><div class="adm-actions">${actions}</div></div>`;
  const facts = (rows) => `<dl class="adm-facts">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
  const sec = (title, body) => `<section class="adm-section"><h2>${title}</h2>${body}</section>`;
  const plain = (cols, rows) => `<div class="table-scroll adm-scroll"><table class="adm-table"><thead><tr>${cols.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>`;
  const timeline = (rows) => `<ol class="adm-timeline">${rows.map(([a, b, c]) => `<li><strong>${a}</strong><span>${b}</span><span>${c}</span></li>`).join("")}</ol>`;
  const link = (label) => `<a class="adm-link" href="#screens">${label}</a>`;

  // OrderDetailView: the buyer and address, the lines with each artist's commission, the history.
  const Q = O.order;
  const items = [["کاسه‌ی سفالی لعاب‌دار", "مریم احمدی", 480000, 2, 10], ["قوری مسی چکش‌خورده", "علی رضایی", 1850000, 1, 4]];
  const sum = items.reduce((t, [, , p, q]) => t + p * q, 0), fee = items.reduce((t, [, , p, q, c]) => t + (p * q * c) / 100, 0);
  const history = [[A.orderStatus.awaiting_payment, "۵ دی ۱۴۰۵، ۱۸:۱۰", Q.system], [A.orderStatus.paid, "۵ دی ۱۴۰۵، ۲۰:۳۰", Q.by("پویا شریفی")]];
  const orderDetail = () => shell("/admin/orders/15", 1, `${back(O.back.orders)}
    ${head(Q.title(fa.format(15)), `${pill(A.orderStatus.paid)}${btns(S.next.paid.map((to) => A.move[to]))}`)}
    ${sec(Q.buyer, facts([[A.orderCols[1], `<a href="#screens">لیلا کریمی</a> — لیلا کریمی`], [A.userCols[1], `<bdi dir="ltr">${digits("09121234567")}</bdi>`],
      [A.orderCols[2], "فارس، شیراز، خیابان زند، کوچه‌ی ۱۲، پلاک ۸، واحد ۳"], [Q.postal, `<bdi dir="ltr">${digits("7134567890")}</bdi>`]]))}
    ${sec(Q.items, plain(Object.values(Q.cols), items.map(([w, n, p, q, c]) => `<tr><td>${w}</td><td><a href="#screens">${n}</a></td><td><bdi>${fa.format(p)}</bdi></td><td>${fa.format(q)}</td>
        <td>${fa.format(c)}٪</td><td><bdi>${fa.format((p * q * c) / 100)}</bdi></td></tr>`).join("")
      + `<tr><th scope="row">${Q.total}</th><td></td><td><bdi>${fa.format(sum)}</bdi></td><td></td><td></td><td><bdi>${fa.format(fee)}</bdi></td></tr>`))}
    ${sec(Q.history, timeline(history))}`);

  // ArtistOpsView: who; public page and user links; plan and verification; the money (net = sales − commission −
  // subscription); plan history; their works; orders that hold their works.
  const R = O.artist, F = R.figures, W = A.workCols;
  const money = [2240000, 89600, 1980000];
  const works = [["قوری مسی چکش‌خورده", 1850000, 1, "featured"], ["جاشمعی ورشو", 390000, 8, "public"], ["سینی مسی قلم‌زنی", 1200000, 2, "public"], ["کاسه‌ی مسی کوچک", 650000, 0, "hidden"]];
  const wTone = { featured: "seal", public: "", hidden: "off" };
  const orders = [[15, "لیلا کریمی", 1850000, "paid", "۵ دی ۱۴۰۵"], [1000, "نیلوفر امینی", 390000, "delivered", "۲۳ آذر ۱۴۰۵"]];
  const artistDetail = () => shell("/admin/artists/2", 2, `${back(O.back.artists)}
    ${head("علی رضایی", link(R.publicPage) + link(R.user), "مسگر · کاشان")}
    ${facts([[A.artistCols[4], O.plan.names.pro], [R.verification, A.approved]])}
    <dl class="adm-ledger adm-ledger--4">${[F.sales, F.commission, F.subscription, F.net].map((k, i) =>
      `<div><dt>${k}</dt><dd><bdi>${fa.format(i < 3 ? money[i] : money[0] - money[1] - money[2])}</bdi></dd></div>`).join("")}</dl>
    ${sec(R.plans, timeline([[O.plan.names.pro, R.since("۱ دی ۱۴۰۵"), ""], [O.plan.names.studio, R.since("۱۰ آذر ۱۴۰۵"), ""]]))}
    ${sec(R.works, plain([W[0], W[2], W[3], W[4]], works.map(([w, p, n, st]) => `<tr><td><a href="#screens">${w}</a></td><td><bdi>${fa.format(p)}</bdi></td><td>${fa.format(n)}</td><td>${pill(A.status[st], wTone[st])}</td></tr>`).join("")))}
    ${sec(R.orders, plain([0, 1, 4, 5, 6].map((k) => A.orderCols[k]), orders.map(([n, who, t, st, d]) => `<tr><td><a href="#screens">${id(n)}</a></td><td>${who}</td><td><bdi>${fa.format(t)}</bdi></td>
      <td>${A.orderStatus[st]}</td><td class="adm-muted">${d}</td></tr>`).join("")))}`);

  window.DS.screensAdminDetail = { orderDetail, artistDetail, back, head, facts, sec, plain, link };
})();
