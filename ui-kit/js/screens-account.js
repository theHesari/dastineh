/* «حساب من» (/dashboard) — the owner's pick (2026-12-27), for an artist and for a buyer.
   Built only from kit pieces: header, Section (title in the margin), product cards, VerifiedBadge, buttons, SideBand. */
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

  // src/features/dashboard/Dashboard (owner's pick 2026-12-27): margin sections, like the landings.
  const account = (artist) => X.frame(`حساب من · /dashboard · ${artist ? "هنرمند" : "خریدار"}`, `
    ${X.header(artist ? "artist" : "buyer")}<div class="acc">${head(artist)}
    ${artist ? `
      ${G.section(A.works, `<div class="strip__grid">${mine.map(U.productCard).join("")}</div>`)}
      ${G.section(A.story, `<p class="acc-story">${a.bio}</p><a class="btn btn--ghost-artist" href="#screens">${A.edit}${I.arrow}</a>`)}
      ${G.section(A.verify, `<div class="acc-verify"><p class="acc-status">${I.check}<span>${A.approved}</span></p></div>`)}
      ${G.section(A.orders, `<p class="caption">${A.ordersLater}</p>`)}` : `
      ${G.section(A.basket, `<a class="btn btn--ghost" href="#screens">${A.basketLink}${I.arrow}</a>`)}`}
    </div>${artist ? "" : G.band("artist", [C.landing.buy.band[0], A.buyerNote, A.toSell], window.DS.screensBuyer.artistArt)}`);

  window.DS.screensAccount = { account };
})();
