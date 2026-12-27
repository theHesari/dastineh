/* Occasion page (and its empty variant), empty basket, not-found and error — built like the app. */
(function () {
  const { icons: I, copy: C, data: D, ui: U, shell: X } = window.DS;
  const S = C.screen;

  // src/components/OccasionArt (yalda): pomegranate in ink lines, seeds in the one seal accent.
  const pomegranate = `<svg class="occasion-art" viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M60 30c-22 0-36 16-36 36s16 38 36 38 36-18 36-38-14-36-36-36z"/><path d="M52 30l8-12 8 12"/>
    <g class="occasion-art__seeds">${[[50, 60], [62, 56], [70, 68], [56, 74], [64, 84], [48, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")}</g></svg>`;

  // src/app/occasions/[slug]: drawing → the occasion's verse as hero (name kept as a hidden h1) → its works.
  const yaldaWorks = ["rug-asli", "crochet-blanket", "copper-teapot", "wood-bowls"];
  const occasion = () => X.frame(S.labels.occasion, `
    ${X.header("buyer")}
    <div class="page-pad page-center">
      ${pomegranate}
      <h1 class="visually-hidden">${S.yalda.name}</h1>
      ${U.verse(S.yalda.verse, S.yalda.poet, "hero")}
      <div class="strip__grid">${D.products.filter((p) => yaldaWorks.includes(p.img)).concat(D.products[2]).slice(0, 4).map(U.productCard).join("")}</div>
    </div>`);

  // src/components/EmptyState on sand with the unboxing drawing and one ghost action.
  const emptyCart = () => X.frame(S.labels.emptyCart, `
    ${X.header("buyer", { phone: true })}
    <div class="page-pad page-center"><h1>${S.cart.title}</h1>
      <div class="empty-state"><img src="img/unboxing.svg" alt=""><p>${S.emptyCart.text}</p>
        <a class="btn btn--ghost" href="#screens">${S.emptyCart.browse}${I.arrow}</a></div>
    </div>`, "phone");

  // src/components/Notice: drawing → title and text → actions, one tight centred group.
  const notice = (label, art, title, body, actions) => X.frame(label, `
    ${X.header("none", { phone: true })}
    <div class="notice"><img class="notice__art" src="img/${art}.svg" alt="">
      <div class="notice__text"><h1>${title}</h1><p>${body}</p></div><div class="row">${actions}</div></div>`, "phone");
  const ghostHome = `<a class="btn btn--ghost" href="#screens">${S.notFound.home}${I.arrow}</a>`;
  const notFound = () => notice(S.labels.notFound, "lost", S.notFound.title, S.notFound.body, U.button(S.notFound.home));
  const error = () => notice(S.labels.error, "spill", S.error.title, S.error.body, `${U.button(S.error.retry)}${ghostHome}`);

  // The occasion with no works yet: same drawing and verse (nowruz), then EmptyState with the other occasions as chips.
  const occasionEmpty = () => X.frame(C.flows.labels.occasionEmpty, `
    ${X.header("buyer", { phone: true })}
    <div class="page-pad page-center">
      <svg class="occasion-art" viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M26 92h68l-6 14H32z"/>${[34, 44, 54, 64, 74, 84].map((x, i) => `<path d="M${x} 92c${i % 2 ? 4 : -4}-18 ${i % 2 ? -2 : 2}-34 ${i % 2 ? 6 : -6}-52"/>`).join("")}<path class="occasion-art__accent" d="M30 98h60"/></svg>
      <h1 class="visually-hidden">${C.hero.occasions[1]}</h1>
      ${U.verse(S.nowruz.verse, S.nowruz.poet, "hero")}
      <div class="empty-state on-sand"><p>${C.flows.occasions.empty}</p>${U.linkChips(C.flows.occasions.others, [C.hero.occasions[0], C.hero.occasions[2]])}</div>
    </div>`, "phone");

  window.DS.screensSystem = { occasion, occasionEmpty, emptyCart, notFound, error };
})();
