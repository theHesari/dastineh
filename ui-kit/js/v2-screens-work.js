/* Product page (/works/[id]): breadcrumb → photo 7 │ details 5 → «از همین هنرمند». */
(function () {
  const { copy: C, data: D, icons: I, v2: P } = window.DS;
  const V = C.v2, S = C.screen.work, H = C.hero;

  const reportOpen = () => {
    const R = C.flows.report;
    return `<form class="rl" onsubmit="event.preventDefault()"><fieldset><legend class="t-small t-strong">${R.legend}</legend>
      ${R.reasons.map((r, i) => `<label class="rl__reason t-small"><input type="radio" name="kit-reason" ${i === 0 ? "checked" : ""}>${r}</label>`).join("")}</fieldset>
      <button type="submit" class="b b--txt">${R.send}</button></form>`;
  };

  // Accent moments: the logo, «افزودن به سبد», the current category in the nav.
  // report: the ReportListing opened (kit only) — three reasons as radios, «فرستادن گزارش» as a text button.
  const work = (kind, { report = false } = {}) => {
    const p = D.products[0], a = D.artist;
    const thumbs = [p.img, "bowl-closeup", a.photo].map((img, i) => `<a href="#" ${i === 0 ? 'aria-current="true"' : ""}>${P.frame(img)}</a>`).join("");
    const body = `
      <div class="wrap">
        ${P.crumbs([V.home, H.spaces[2], p.title])}
        <article class="g pp">
          <div class="pp__media c7">${P.frame(p.img, { alt: p.title })}<div class="pp__thumbs">${thumbs}</div></div>
          <div class="pp__info">
            <div class="pp__head">
              <a class="card__maker" href="#">${p.maker}${P.vmark()} · ${p.city}</a>
              <h1 class="t-title">${p.title}</h1>
              ${P.price(p.price, "pp__price")}
            </div>
            <div class="pp__buy">
              ${P.btn(C.buttons.addToCart, "pri", { icon: I.cart, cls: "b--full" })}
              ${P.btn(V.save, "txt", { icon: P.ic.save })}
            </div>
            <p class="t-body">${S.description}</p>
            <dl class="facts">${S.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
            <p class="pp__badge">${I.verified}<span>${C.badge}</span></p>
            <div class="maker">
              ${P.frame(a.photo, { sq: true })}
              <div class="maker__id"><span class="t-body t-strong">${a.name}</span><span class="t-caption quiet">${a.craft} · ${a.city}</span>
                <p>${D.makers.maryam.line}</p>
                <a class="b b--txt" href="#">${S.readMore}${I.arrow}</a></div>
            </div>
            ${report ? reportOpen() : `<a class="report" href="#">${S.report}</a>`}
          </div>
        </article>
      </div>
      ${P.rowSection(V.fromArtist, [D.products[4], V.maryamMore[0], V.extra[2], V.maryamMore[1]].map((w) => P.card(w)).join(""), { more: V.more })}`;
    return P.screen(report ? C.flows.labels.workReport : V.labels.work, "buy", `${P.header("buy", { current: 2, cart: 2 })}${body}${P.footer()}`, kind);
  };

  window.DS.v2screens = Object.assign(window.DS.v2screens || {}, { work });
})();
