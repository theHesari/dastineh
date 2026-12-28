/* Buyer home (/shop) and search results (/search), built only from v2 parts and the kit's real copy and photos. */
(function () {
  const { copy: C, data: D, icons: I, v2: P } = window.DS;
  const V = C.v2, L = C.landing, H = C.hero, F = C.flows.search;

  // Accent moments: the logo and the search button (no nav item is current on the home page).
  const shop = (kind) => {
    const M = D.makers;
    const hero = `
      <section class="wrap"><div class="g hero">
        <div class="hero__text c7">
          <div class="hero__verse"><h1 class="t-display">${H.buyerVerse}</h1><p class="t-caption quiet">${H.buyerPoet}</p></div>
          ${P.search("shop")}
          ${P.chipRow()}
        </div>
        <figure class="hero__photo">${P.frame(M.narges.img, { alt: L.hands(M.narges.name, M.narges.craft, M.narges.city) })}
          <figcaption>${L.hands(M.narges.name, M.narges.craft, M.narges.city)}</figcaption></figure>
      </div></section>`;
    const fresh = P.rowSection(L.buy.fresh, D.products.concat(V.extra.slice(0, 2)).map((p) => P.card(p)).join(""), { more: L.more });
    const occasions = P.section(L.buy.occasions, V.occasionTiles.map(([k, name, n]) => `
      <a class="tile c3" href="#"><div class="ph ph--art">${window.DS.art.svg(k)}</div><span class="t-body t-strong">${name}</span><span class="t-caption quiet">${n}</span></a>`).join(""));
    const m = M.maryam;
    const artist = P.section(L.buy.artist, `
      <div class="al c9 sub">
        <div class="al__photo c3">${P.frame(m.img, { sq: true })}</div>
        <figure class="al__text c6"><blockquote class="t-lead">«${D.artist.bio}»</blockquote>
          <figcaption class="al__who"><span class="t-body t-strong">${m.name}</span><span class="t-caption quiet">${m.craft}، ${m.city}</span></figcaption>
          <a class="b b--txt" href="#">${L.fullStory}${I.arrow}</a></figure>
      </div>`);
    const wish = P.section(L.buy.wish, `<div class="c9">${P.ask("wish", L.buy.wishPh)}</div>`);
    return P.screen(V.labels.shop, "buy", `${P.header("buy")}${hero}${fresh}${occasions}${artist}${wish}${P.band(L.buy.band)}${P.footer()}`, kind);
  };

  // Accent moments: the logo and the current category in the nav. The search button is an outline here.
  const search = (kind) => {
    const pick = [0, 6, 9, 4].map((i) => D.products[i]).concat(V.extra.slice(0, 2), D.products[5], V.extra[2]);
    const body = `
      <div class="wrap srp">
        ${P.crumbs([V.home, H.spaces[2]])}
        <div class="srp__head g"><h1 class="t-display c12">${H.spaces[2]}</h1>
          <div class="c6">${P.search("srp", { value: "", primary: false })}</div></div>
        <div class="srp__filters">${P.chipRow({ type: 2 })}</div>
        <div class="srp__count"><p class="t-caption quiet" aria-live="polite">${F.results(54)}</p><p class="t-caption quiet">${V.sortNote}</p></div>
        <div class="g grid4">${pick.map((p) => P.card(p)).join("")}</div>
        <nav class="pager" aria-label="${V.search}">
          <a class="b b--txt" href="#">${I.back}${F.prev}</a>
          <span class="t-caption quiet">${V.pageOf("۲", "۳")}</span>
          <a class="b b--txt" href="#">${F.next}${I.arrow}</a>
        </nav>
      </div>`;
    return P.screen(V.labels.search, "buy", `${P.header("buy", { current: 2 })}${body}${P.footer()}`, kind);
  };

  window.DS.v2screens = Object.assign(window.DS.v2screens || {}, { shop, search });
})();
