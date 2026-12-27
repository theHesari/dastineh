/* Artist screens, built like the app: /sell, the story step, the first work, and the public artist page. */
(function () {
  const { icons: I, copy: C, data: D, ui: U, shell: X } = window.DS;
  const H = C.hero, S = C.screen, F = C.form, A = S.about;

  // /sell mirrors /shop (owner's picks, 2026-12-27): hands hero with the one indigo action; process, reasons and terms
  // as margin sections; a maker who sells here; the question box; the band inviting buyers.
  const sell = () => {
    const G = window.DS.landing, L = C.landing, M = D.makers;
    return X.frame(S.labels.sell, `
    ${X.header("artist")}
    ${G.hero("sell", U.button(H.startSelling, "artist"), M.ali)}
    ${G.section([S.sell.processTitle, ""], `<ol class="flow">${S.sell.steps.map(([t, b], i) => `
        <li class="flow__step"><span class="flow__icon">${[I.user, I.image, I.spark][i]}</span>
          <h3>${t}${i === 2 ? `<span class="soon">${S.sell.soon}</span>` : ""}</h3><p>${b}</p></li>`).join("")}</ol>
      <div class="flow__outcomes">${S.sell.outcomes.map(([t, b], i) => `
        <div class="flow__step"><span class="flow__icon flow__icon--ink">${i ? I.user : I.check}</span><h3>${t}</h3><p>${b}</p></div>`).join("")}</div>`)}
    ${G.section([S.sell.whyTitle, ""], `<div class="why">${S.sell.why.map(([t, b]) => `<div><h3>${t}</h3><p>${b}</p></div>`).join("")}</div>`)}
    ${G.section([S.sell.termsTitle, ""], `<div class="terms"><h3>${S.sell.plansTitle}</h3>
      <div class="plans">${S.sell.plans.map(([n, m, pct]) => `
        <div class="plan"><span class="plan__name">${n}</span><span class="plan__amount">${m} <small>${S.sell.perMonth}</small></span><span class="plan__pct">${pct}</span></div>`).join("")}</div>
      <div class="terms__items">${S.sell.items.map(([t, b]) => `<div class="terms__item"><h3>${t}</h3><p>${b}</p></div>`).join("")}</div></div>`)}
    ${G.section(L.sell.artist, G.artistLine(M.sara), L.fullStory)}
    ${G.section(L.sell.ask, G.ask(L.sell.askPh, true))}
    ${G.band("buyer", L.sell.band, window.DS.screensBuyer.buyerArt)}`);
  };

  // src/app/dashboard/about: asked once after sign-up, before the first work; one indigo primary, no verse.
  const about = () => X.frame(S.labels.about, `
    ${X.header("artist", { phone: true })}
    <div class="page-pad page-center"><h1>${A.title}</h1>
      <form class="form-screen" onsubmit="event.preventDefault()">
        <p class="form-screen__sub">${A.sub}</p>
        <div class="field"><label for="k-craft">${A.craft}</label><input class="input" id="k-craft" placeholder="${A.craftPh}"></div>
        <div class="field"><label for="k-city">${A.city} <span class="optional">${F.optional}</span></label><input class="input" id="k-city"></div>
        <div class="field"><label for="k-bio">${A.bio}</label><textarea class="input" id="k-bio" rows="6">${D.artist.bio}</textarea><span class="hint">${A.bioHint}</span></div>
        ${U.button(A.continue, "artist")}
      </form>
    </div>`, "phone");

  // src/features/works/WorkForm: four required fields, the rest folded away; category is a select.
  const form = () => X.frame(S.labels.form, `
    ${X.header("artist", { phone: true })}
    <div class="page-pad page-center"><h1>${F.title}</h1>
      <form class="form-screen" onsubmit="event.preventDefault()">
        <p class="form-screen__sub">${F.sub}</p>
        <div class="field"><span class="visually-hidden">${F.photo}</span>
          <label class="upload" for="s-photo">${I.image}<span>${F.upload}</span></label>
          <input class="visually-hidden" id="s-photo" type="file" accept="image/*"><span class="hint">${F.photoHint}</span></div>
        <div class="field"><label for="s-title">${F.itemTitle}</label><input class="input" id="s-title" placeholder="${F.itemTitlePh}"></div>
        <div class="field"><label for="s-price">${F.price}</label><input class="input" id="s-price" inputmode="numeric" placeholder="۴۸۰٬۰۰۰"></div>
        <div class="field"><label for="s-cat">${F.category}</label><select class="input" id="s-cat">${S.categories.map((c) => `<option>${c}</option>`).join("")}</select></div>
        <details class="more"><summary>${F.more}</summary><p class="hint">${F.moreBody}</p></details>
        ${U.button(C.buttons.publish, "artist")}
      </form>
    </div>`, "phone");

  // src/components/ArtistProfile (owner, 2026-12-27): built from the landing pieces — the hero shape (name, craft and
  // city, the badge, the first line of their story beside the workshop photo), then margin sections for the rest of the
  // story and the works (ProductList: «کارهای بیشتر» only when they have more than three rows).
  const artistPage = (phone = true) => {
    const G = window.DS.landing, P = C.landing.profile, a = D.artist;
    const head = `
      <section class="lh"><div class="ph__text"><h1>${a.name}</h1><span class="caption">${a.craft} · ${a.city}</span>${U.badge()}
        <p class="ph__line">«${D.makers.maryam.line}»</p></div>
        <figure class="lh__photo"><img src="img/${a.photo}.webp" alt=""></figure></section>`;
    return X.frame(phone ? S.labels.artistPage : S.labels.artistPage.replace("موبایل", "دسکتاپ"), `
      ${X.header("buyer", { phone })}${head}
      ${G.section([P.story(a.name), P.storySub], `<div class="story"><p>${a.bio.slice(D.makers.maryam.line.length).trim()}</p></div>`)}
      ${G.section([P.works(a.name), P.worksSub], U.productList(D.products.filter((p) => p.maker === a.name), false))}`, phone ? "phone" : "desktop");
  };

  window.DS.screensArtist = { sell, about, form, artistPage };
})();
