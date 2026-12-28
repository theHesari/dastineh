/* v2 components as string templates (spec/DESIGN-SYSTEM.md §6). One version each; the side only swaps the accent. */
(function () {
  const { icons: I, copy: C } = window.DS;
  const V = C.v2;
  const fa = new Intl.NumberFormat("fa-IR");
  const line = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ic = {
    chev: line('<path d="M14.5 6l-6 6 6 6"/>'),
    save: line('<path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.4 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>'),
    tick: line('<path d="M6 12.5l4 4 8-9"/>'),
  };

  const price = (n, cls = "price") => `<span class="${cls}">${fa.format(n)}<small>${C.toman}</small></span>`;
  const vmark = () => `<span class="vmark" role="img" aria-label="${C.badge}" title="${C.badge}">${I.verified}</span>`;

  // §4: every work in the same 4:5 cream frame; no photo → the craft icon in a 1.5px stone line.
  const frame = (img, { sq = false, craft = "bowl", alt = "" } = {}) => img
    ? `<div class="ph ${sq ? "ph--sq" : ""}"><img src="img/${img}.webp" alt="${alt}"></div>`
    : `<div class="ph ph--empty ${sq ? "ph--sq" : ""}" role="img" aria-label="${alt || "بی‌عکس"}">${I[craft] || I.image}</div>`;

  const card = (p, cls = "") => `
    <a class="card ${cls}" href="#">
      ${frame(p.img, { craft: p.craft })}
      <span class="card__body">
        <span class="card__title">${p.title}</span>
        <span class="card__maker">${p.maker}${p.verified ? vmark() : ""} · ${p.city}</span>
        ${price(p.price)}
      </span>
    </a>`;

  // Header: seal + «دستینه» | search, basket (count), account; then the section links, the current one underlined.
  // links: false for pages outside the two sides (chooser, sign-in, system pages); account: «حساب من» once signed in.
  const header = (side = "buy", { current = -1, cart = 0, links: withLinks = true, account = false } = {}) => {
    const links = side === "buy" ? [...C.screen.categories, V.occasions] : V.artistLinks;
    const sw = side === "buy" ? C.screen.nav.toSell : C.screen.nav.toShop;
    return `
    <header class="hd">
      <div class="wrap hd__top">
        <a class="hd__brand" href="#">${I.seal(C.name)}<span class="hd__word">${C.name}</span></a>
        <nav class="hd__acts" aria-label="${C.name}">
          <a class="hd__act" href="#" aria-label="${V.search}">${I.search}</a>
          <a class="hd__act" href="#">${I.cart}<span class="hd__lbl">${C.nav.cart}</span>${cart ? `<span class="num">${fa.format(cart)}</span>` : ""}</a>
          <a class="hd__act" href="#">${I.user}<span class="hd__lbl">${account ? C.screen.nav.account : C.nav.signIn}</span></a>
        </nav>
      </div>
      ${withLinks ? `<nav class="hd__nav" aria-label="${side === "buy" ? C.hero.spacesLabel : C.hero.startSelling}"><div class="wrap">
        <div class="hd__links">${links.map((t, i) => `<a href="#" ${i === current ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</div>
        <a class="hd__switch" href="#">${sw}</a>
      </div></nav>` : ""}
    </header>`;
  };

  const crumbs = (items) => `<nav aria-label="${V.home}"><ol class="crumbs">${items.map((t, i) => i === items.length - 1
    ? `<li aria-current="page">${t}</li>` : `<li><a href="#">${t}</a></li><li aria-hidden="true">${ic.chev}</li>`).join("")}</ol></nav>`;

  const btn = (label, kind = "pri", { icon = "", cls = "", attrs = "" } = {}) =>
    `<button type="button" class="b b--${kind} ${cls}" ${attrs}>${icon}<span>${label}</span></button>`;

  // Search pill, button inside; the button is primary only on landings, otherwise the ink outline.
  const search = (id, { value = "", primary = true, cls = "" } = {}) => `
    <form class="srch ${cls}" role="search" onsubmit="event.preventDefault()">
      ${I.search}<label class="vh" for="q-${id}">${C.hero.search}</label>
      <input id="q-${id}" type="search" placeholder="${V.searchPh}" value="${value}">
      <button class="b ${primary ? "b--pri" : "b--sec"}" type="submit">${C.hero.search}</button>
    </form>`;

  const chip = (t, on = false, cls = "") => `<button type="button" class="chip ${cls}" aria-pressed="${on}">${on ? ic.tick : ""}${t}</button>`;
  const chipRow = ({ occasion = -1, type = -1 } = {}) => `
    <div class="chips" role="group" aria-label="${C.hero.occasionsLabel}، ${C.hero.spacesLabel}">
      ${C.hero.occasions.map((t, i) => chip(t, i === occasion)).join("")}<span class="chips__rule" aria-hidden="true"></span>
      ${C.hero.spaces.map((t, i) => chip(t, i === type)).join("")}</div>`;

  const pill = (tone, t) => `<span class="pill pill--${tone}">${t}</span>`;

  // Margin section: the title in the start 3 columns, the content on the other 9 (subgrid, so cards land on lines).
  const section = ([title, lead], body, { more = "", cls = "" } = {}) => `
    <section class="wrap"><div class="g ms ${cls}">
      <div class="ms__head c3"><h2 class="t-title">${title}</h2><p class="t-body quiet">${lead}</p>
        ${more ? `<a class="b b--txt" href="#">${more}${I.arrow}</a>` : ""}</div>
      <div class="ms__body sub">${body}</div></div></section>`;

  const band = ([title, lead, cta]) => `
    <section class="band"><div class="wrap g"><div class="band__in c6">
      <h2 class="t-title">${title}</h2><p class="t-body">${lead}</p>
      <a class="b b--sec" href="#">${cta}${I.arrow}</a></div></div></section>`;

  const footer = () => `
    <footer class="ft"><div class="wrap">
      <div class="g">
        <div class="ft__brand c3"><a class="hd__brand" href="#">${I.seal(C.name)}<span class="hd__word">${C.name}</span></a><p class="t-caption quiet">${C.brandLine}</p></div>
        <div class="c3" aria-hidden="true"></div>
        ${V.footer.cols.map(([h, items]) => `<nav class="c2"><h3>${h}</h3><ul>${items.map((t) => `<li><a href="#">${t}</a></li>`).join("")}</ul></nav>`).join("")}
        <p class="ft__base c12 t-caption quiet">${V.footer.base}</p>
      </div></div></footer>`;

  // A request box (WishForm / the artist's question): the search pill with «بفرستید» inside, as an outline button.
  const ask = (id, ph, { phone = false } = {}) => `
    <form class="ask" onsubmit="event.preventDefault()">
      ${phone ? `<div class="field"><label for="${id}-tel">${C.landing.phone}</label><input id="${id}-tel" type="tel" dir="ltr" inputmode="tel"></div>` : ""}
      <div class="srch"><label class="vh" for="${id}">${ph}</label><input id="${id}" placeholder="${ph}"><button class="b b--sec" type="submit">${C.landing.send}</button></div>
      ${phone ? "" : `<button type="button" class="b b--txt">${C.landing.addPhone}</button>`}
    </form>`;

  // One screen: a container with its own phone rules, and the label above it. kind "phone" pins it to 390px.
  const screen = (label, side, body, kind = "") => `
    <article class="shot ${kind === "phone" ? "shot--phone" : ""}" aria-label="${label}"><p class="shot__label">${label.replace(/(\/[\w/[\]?=-]*)/, '<bdi dir="ltr">$1</bdi>')}</p>
      <div class="scr ${side === "sell" ? "scr--sell" : ""}" data-screen="${label}"><div class="scr-in">${body}</div></div></article>`;

  window.DS.v2 = { fa, ic, price, vmark, frame, card, header, crumbs, btn, search, chip, chipRow, pill, section, band, footer, ask, screen };
})();
