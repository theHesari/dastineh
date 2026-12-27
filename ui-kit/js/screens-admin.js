/* Admin app (port 3001, team accounts only): its own shell — brand, side navigation — then the work area.
   Operate mode: figures as a ledger, tables you can sort and search, actions as text buttons per row. */
(function () {
  const { icons: I, copy: C, data: D } = window.DS;
  const A = C.admin;

  const shell = (label, current, body) => `
    <div class="frame frame--desktop"><div class="frame__label"><bdi dir="ltr">localhost:3001${label}</bdi></div><div class="frame__screen">
      <div class="adm">
        <aside class="adm__side"><span class="adm__brand">${I.seal(C.name)}<span>${A.brand}</span></span>
          <nav>${A.nav.map((n, i) => `<a href="#screens" ${i === current ? 'aria-current="page"' : ""}>${n}</a>`).join("")}</nav>
          <button type="button" class="btn btn--text">${A.signOut}</button></aside>
        <main class="adm__main">${body}</main>
      </div></div></div>`;

  const bars = (a, b) => {
    const max = Math.max(...a, ...b), h = (v) => Math.round((v / max) * 120);
    return `<svg class="adm-chart" viewBox="0 0 560 160" role="img" aria-label="${A.growth}">${a.map((v, i) => `
      <rect x="${520 - i * 70}" y="${140 - h(v)}" width="22" height="${h(v)}" class="adm-chart__a"/>
      <rect x="${494 - i * 70}" y="${140 - h(b[i])}" width="22" height="${h(b[i])}" class="adm-chart__b"/>`).join("")}
      <line x1="0" y1="140.5" x2="560" y2="140.5" class="adm-chart__axis"/></svg>`;
  };

  const overview = () => shell("/admin", 0, `
    <div class="adm__head"><h1>${A.overview}</h1><div class="seg" role="group">${A.periods.map((p, i) => `<button type="button" ${i === 1 ? 'aria-pressed="true"' : ""}>${p}</button>`).join("")}</div></div>
    <dl class="adm-ledger">${A.figures.map(([k, v, n]) => `<div><dt>${k}</dt><dd>${v}</dd><dd class="adm-ledger__note">${n}</dd></div>`).join("")}</dl>
    <div class="adm-grid">
      <section><h2>${A.action}</h2><ul class="adm-todo">${A.actions.map(([n, t, a]) => `<li><strong>${n}</strong><span>${t}</span><a href="#screens">${a}${I.arrow}</a></li>`).join("")}</ul></section>
      <section><h2>${A.growth}</h2>${bars([2, 3, 1, 4, 2, 5, 3], [4, 6, 3, 8, 5, 9, 6])}
        <p class="adm-legend"><span class="adm-legend__a"></span>${A.growthLegend[0]}<span class="adm-legend__b"></span>${A.growthLegend[1]}</p></section>
    </div>
    <section><h2>${A.activity}</h2><table class="adm-table"><tbody>${A.events.map(([w, e, t]) => `<tr><td><strong>${w}</strong></td><td>${e}</td><td class="adm-muted">${t}</td></tr>`).join("")}</tbody></table></section>`);

  const table = (cols, rows) => `<div class="table-scroll"><table class="adm-table"><thead><tr>${cols.map((c) => `<th>${c ? `<button type="button" class="sort">${c}</button>` : ""}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>`;
  const tools = `<div class="adm__tools"><div class="search"><span class="search__icon" aria-hidden="true">${I.search}</span><input class="search__input" placeholder="${A.search}" aria-label="${A.search}"></div></div>`;
  const makers = [["مریم احمدی", "سفالگر", "لالجین", true, "۲"], ["علی رضایی", "مسگر", "کاشان", true, "۴"], ["فاطمه ریگی", "سوزن‌دوز", "زاهدان", false, "۲"], ["کاوه یزدانی", "سفالگر", "میبد", false, "۳"]];
  const artists = () => shell("/admin/artists", 2, `
    <div class="adm__head"><h1>${A.artists}</h1></div>${tools}
    ${table(A.artistCols, makers.map(([n, c, city, v, w]) => `<tr><td><strong>${n}</strong></td><td>${c}</td><td>${city}</td><td>${v ? `<span class="adm-ok">${I.verified}${A.verified}</span>` : A.notVerified}</td><td>${w}</td><td class="adm-muted">آذر ۱۴۰۵</td><td><button type="button" class="btn btn--text">${A.open}</button></td></tr>`).join(""))}`);

  const works = () => shell("/admin/works", 3, `
    <div class="adm__head"><h1>${A.works}</h1></div>${tools}
    ${table(A.workCols, D.products.slice(0, 6).map((p, i) => `<tr><td><span class="adm-work"><img src="img/${p.img}.webp" alt="">${p.title}</span></td><td>${p.maker}</td><td>${new Intl.NumberFormat("fa-IR").format(p.price)}</td><td>${["۸", "۸", "۱", "۸", "۲", "۸"][i]}</td>
      <td><span class="adm-pill ${i === 0 ? "adm-pill--featured" : ""}">${i === 0 ? A.status.featured : A.status.public}</span></td>
      <td><button type="button" class="btn btn--text">${A.feature}</button><button type="button" class="btn btn--text">${A.hide}</button></td></tr>`).join(""))}`);

  const orders = () => shell("/admin/orders", 1, `
    <div class="adm__head"><h1>${A.orders}</h1></div><div class="empty-state"><p>${A.ordersEmpty}</p></div>`);

  window.DS.screensAdmin = { overview, artists, works, orders };
})();
