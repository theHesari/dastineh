/* Occasion page, empty basket, not-found, error and the team queue — built like the app. */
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

  // src/features/team: ink screens — the team nav, then a sortable TanStack table with text actions per row.
  const team = () => X.frame(S.labels.team, `
    ${X.header("none")}
    <div class="page-pad page-center"><h1>${S.team.title}</h1>
      <nav class="team-nav">${S.team.nav.map((n) => `<a href="#screens">${n}</a>`).join("")}</nav>
      <div class="table-scroll"><table class="team-table">
        <thead><tr>${S.team.columns.map((c, i) => `<th>${i < 3 ? `<button type="button" class="sort">${c}</button>` : c}</th>`).join("")}</tr></thead>
        <tbody>${S.team.rows.map(([who, st, when, acts]) => `<tr><td>${who}</td><td>${st}</td><td>${when}</td>
          <td><span class="team-actions">${acts.map((a) => `<button type="button" class="btn btn--text">${a}</button>`).join("")}</span></td></tr>`).join("")}</tbody>
      </table></div>
    </div>`);

  window.DS.screensSystem = { occasion, emptyCart, notFound, error, team };
})();
