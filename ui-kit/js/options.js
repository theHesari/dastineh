/* «گزینه‌ها برای انتخاب»: the owner's open questions, each answered with labelled options on the real screens.
   1 — the drawings (js/options-art.js) on the chooser doors, the /shop occasion tiles and the occasion page.
   2 — two /sell layouts with their /shop twins (js/options-sell.js). The scrolling row is not an option: it is built
   into the screens (js/v2-row.js). */
(function () {
  const { copy: C, data: D, icons: I, ui: U, v2: P, optionsArt: A, optionsSell: SL } = window.DS;
  const O = C.options, H = C.hero, V = C.v2, L = C.landing, S = C.screen;
  const STYLES = ["a", "b", "c"];

  const optHead = ([letter, name, desc], num) => `
    <header class="opt__head"><h3 class="t-title"><span class="opt__letter">${num}-${letter}</span>${name}</h3><p class="t-body quiet">${desc}</p></header>`;

  // All five drawings side by side, now and in each option, at the door size (112px).
  const compare = () => `
    <figure class="ocmp"><figcaption class="t-caption quiet">${O.art.compare}</figcaption>
      <div class="ocmp__grid" role="table">
        <div class="ocmp__row" role="row"><span role="columnheader"></span>${O.art.names.map((n) => `<span class="t-caption quiet" role="columnheader">${n}</span>`).join("")}</div>
        ${[["now", O.art.now], ...STYLES.map((s, i) => [s, `۱-${O.art.options[i][0]}`])].map(([st, label]) => `
        <div class="ocmp__row" role="row"><span class="t-small t-strong" role="rowheader">${label}</span>
          ${["jar", "pot", "yalda", "nowruz", "gift"].map((k) => `<span role="cell">${A.svg(k, st, "door-art")}</span>`).join("")}</div>`).join("")}
      </div></figure>`;

  // The chooser (/) with the two doors at their real size.
  const doors = (st) => P.screen(O.art.labels[0], "buy", `${P.header("buy", { links: false })}
    <div class="doors">
      <div class="doors__half"><div class="doors__inner">${A.svg("jar", st, "door-art")}${U.verse(H.buyerVerse, H.buyerPoet, "hero")}<a class="b b--txt" href="#">${S.doors.buyer}${I.arrow}</a></div></div>
      <div class="doors__half doors__half--artist"><div class="doors__inner">${A.svg("pot", st, "door-art")}${U.verse(H.artistVerse, H.artistPoet, "hero")}<a class="b b--txt" href="#">${S.doors.artist}${I.arrow}</a></div></div>
    </div>`);

  // /shop: the fresh row (real photos) and, under it, the occasion tiles drawn until a cover photo exists (88px).
  const tiles = (st) => P.screen(O.art.labels[1], "buy", `${P.header("buy")}
    ${P.rowSection(L.buy.fresh, D.products.slice(0, 8).map((p) => P.card(p)).join(""), { more: L.more })}
    ${P.section(L.buy.occasions, [["yalda", ...V.occasionTiles[0].slice(1)], ["nowruz", ...V.occasionTiles[1].slice(1)], ["gift", ...V.occasionTiles[2].slice(1)]].map(([k, name, n]) => `
      <a class="tile c3" href="#"><div class="ph ph--art">${A.svg(k, st, "oart--tile")}</div><span class="t-body t-strong">${name}</span><span class="t-caption quiet">${n}</span></a>`).join(""))}<div class="opt__pad"></div>`);

  // The occasion page head: the verse and the drawing at 160px.
  const head = (st) => P.screen(O.art.labels[2], "buy", `${P.header("buy", { current: 3 })}
    <div class="wrap">${P.crumbs([V.home, V.occasions, S.yalda.name])}
      <div class="g occ"><div class="occ__text c7"><h1 class="vh">${S.yalda.name}</h1><p class="t-display occ__verse">${S.yalda.verse}</p><p class="t-caption quiet">${S.yalda.poet}</p></div>
        <div class="occ__art c5">${A.svg("yalda", st, "occasion-art")}</div></div></div><div class="opt__pad"></div>`);

  const art = () => `
    <div class="opt-group"><h3 class="kit-group">${O.art.title}</h3><p class="t-body quiet opt-lead">${O.art.lead}</p>${compare()}</div>
    ${STYLES.map((st, i) => `<div class="opt" id="opt-1${st}">${optHead(O.art.options[i], "۱")}
      <div class="frames">${doors(st)}${tiles(st)}${head(st)}</div></div>`).join("")}`;

  const sell = () => `
    <div class="opt-group"><h3 class="kit-group">${O.sell.title}</h3><p class="t-body quiet opt-lead">${O.sell.lead}</p></div>
    ${[0, 1].map((o) => `<div class="opt" id="opt-2${o}">${optHead(O.sell.options[o], "۲")}<div class="frames">${SL.variant(o).join("")}</div></div>`).join("")}`;

  window.DS.options = () => U.section("options", O.head, art() + sell());
})();
