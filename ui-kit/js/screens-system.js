/* Occasion page (and its empty variant), empty basket, not-found and error — built like the app.
   The occasion page is start-aligned with a breadcrumb; the empty and system pages are the centred exceptions (§3). */
(function () {
  const { icons: I, copy: C, data: D, ui: U, shell: X, v2: P } = window.DS;
  const S = C.screen, V = C.v2;

  // src/components/OccasionArt: ink lines with one accent detail (the pomegranate's seeds, the sabzeh's cloth).
  const svg = (body) => `<svg class="occasion-art" viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const pomegranate = svg(`<path d="M60 30c-22 0-36 16-36 36s16 38 36 38 36-18 36-38-14-36-36-36z"/><path d="M52 30l8-12 8 12"/>
    <g class="occasion-art__seeds">${[[50, 60], [62, 56], [70, 68], [56, 74], [64, 84], [48, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")}</g>`);
  const sabzeh = svg(`<path d="M26 92h68l-6 14H32z"/>${[34, 44, 54, 64, 74, 84].map((x, i) => `<path d="M${x} 92c${i % 2 ? 4 : -4}-18 ${i % 2 ? -2 : 2}-34 ${i % 2 ? 6 : -6}-52"/>`).join("")}<path class="occasion-art__accent" d="M30 98h60"/>`);

  // src/app/occasions/[slug]: breadcrumb → the verse as the page's display line (the name is the h1 for readers and
  // search) with the drawing at the end → its works. Accent moments: the logo, «مناسبت‌ها» in the nav, the drawing.
  const head = (name, verse, poet, art) => `
    <div class="wrap">${P.crumbs([V.home, V.occasions, name])}
      <div class="g occ">
        <div class="occ__text c7"><h1 class="vh">${name}</h1><p class="t-display occ__verse">${verse}</p><p class="t-caption quiet">${poet}</p></div>
        <div class="occ__art c5">${art}</div>
      </div></div>`;
  const yaldaWorks = ["rug-asli", "crochet-blanket", "copper-teapot", "wood-bowls"];
  const occasion = () => X.frame(S.labels.occasion, `
    ${X.header("buyer", { current: 3 })}${head(S.yalda.name, S.yalda.verse, S.yalda.poet, pomegranate)}
    ${P.section([`برای ${S.yalda.name}`, V.worksCount("۱۴")], D.products.filter((p) => yaldaWorks.includes(p.img)).concat(D.products[2]).slice(0, 3).map((p) => P.card(p, "c3")).join(""), { more: V.more })}`);

  // The occasion with no works yet: same head (nowruz), then the centred empty state with the other occasions as chips.
  const occasionEmpty = () => X.frame(C.flows.labels.occasionEmpty, `
    ${X.header("buyer", { current: 3 })}${head(C.hero.occasions[1], S.nowruz.verse, S.nowruz.poet, sabzeh)}
    <div class="wrap"><div class="empty-state"><p class="t-body">${C.flows.occasions.empty}</p>${U.linkChips(C.flows.occasions.others, [C.hero.occasions[0], C.hero.occasions[2]])}</div></div>`, "phone");

  // src/components/EmptyState: the unboxing drawing, one line and one text button, centred.
  const emptyCart = () => X.frame(S.labels.emptyCart, `
    ${X.header("buyer")}
    <div class="wrap page"><div class="g page-title"><h1 class="c12">${S.cart.title}</h1></div>
      <div class="empty-state"><img src="img/unboxing.svg" alt=""><p class="t-body">${S.emptyCart.text}</p>
        <a class="b b--txt" href="#screens">${S.emptyCart.browse}${I.arrow}</a></div>
    </div>`, "phone");

  // src/components/Notice (system pages, centred): drawing → title and text → actions, one tight group.
  const notice = (label, art, title, body, actions) => X.frame(label, `
    ${X.header("none")}
    <div class="notice"><img class="notice__art" src="img/${art}.svg" alt="">
      <div class="notice__text"><h1>${title}</h1><p class="t-body quiet">${body}</p></div><div class="row">${actions}</div></div>`, "phone");
  const textHome = `<a class="b b--txt" href="#screens">${S.notFound.home}${I.arrow}</a>`;
  const notFound = () => notice(S.labels.notFound, "lost", S.notFound.title, S.notFound.body, U.button(S.notFound.home));
  const error = () => notice(S.labels.error, "spill", S.error.title, S.error.body, `${U.button(S.error.retry)}${textHome}`);

  window.DS.screensSystem = { occasion, occasionEmpty, emptyCart, notFound, error };
})();
