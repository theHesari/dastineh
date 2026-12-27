/* Artist screens, built like the app: /sell, the story step, the first work, and the public artist page. */
(function () {
  const { icons: I, copy: C, data: D, ui: U, shell: X } = window.DS;
  const H = C.hero, S = C.screen, F = C.form, A = S.about;

  // /sell mirrors /shop (owner's picks, 2026-12-27): hands hero with the one indigo action; process, reasons and terms
  // as margin sections; a maker who sells here; the question box; the band inviting buyers.
  const sell = () => {
    const G = window.DS.landing, L = C.landing, M = D.makers;
    return X.frame(S.labels.sell, `
    ${X.header("artist", { signedIn: false })}
    ${G.hero("sell", U.button(H.startSelling, "artist"), M.ali)}
    ${G.section([S.sell.processTitle, ""], `<ol class="flow">${S.sell.steps.map(([t, b], i) => `
        <li class="flow__step"><span class="flow__icon">${[I.user, I.image, I.spark][i]}</span>
          <h3>${t}${i === 2 ? `<span class="soon">${S.sell.soon}</span>` : ""}</h3><p>${b}</p></li>`).join("")}</ol>
      <div class="flow__outcomes">${S.sell.outcomes.map(([t, b], i) => `
        <div class="flow__step"><span class="flow__icon flow__icon--ink">${i ? I.user : I.check}</span><h3>${t}</h3><p>${b}</p></div>`).join("")}</div>`)}
    ${G.section([S.sell.whyTitle, ""], `<div class="why">${S.sell.why.map(([t, b]) => `<div><h3>${t}</h3><p>${b}</p></div>`).join("")}</div>`)}
    ${G.section([S.sell.termsTitle, ""], `<div class="terms"><h3>${S.sell.plansTitle}</h3>
      <div class="plans">${S.sell.plans.map(([n, m, pct]) => `
        <div class="plan"><span class="plan__name">${n}</span><span class="plan__amount">${m} <small>${S.sell.perMonth}</small></span><span class="plan__pct">${pct}</span></div>`).join("")}</div><p class="plan__note">${S.sell.plansNote}</p>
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
  // more: an artist who already has works sees titleMore / subMore instead of the first-work title.
  const form = (more = false, k = more ? "s2" : "s") => X.frame(more ? S.labels.formMore : S.labels.form, `
    ${X.header("artist", { phone: true })}
    <div class="page-pad page-center"><h1>${more ? F.titleMore : F.title}</h1>
      <form class="form-screen" onsubmit="event.preventDefault()">
        <p class="form-screen__sub">${more ? F.subMore : F.sub}</p>
        <div class="field"><span class="visually-hidden">${F.photo}</span>
          <label class="upload" for="${k}-photo">${I.image}<span>${F.upload}</span></label>
          <input class="visually-hidden" id="${k}-photo" type="file" accept="image/*"><span class="hint">${F.photoHint}</span></div>
        <div class="field"><label for="${k}-title">${F.itemTitle}</label><input class="input" id="${k}-title" placeholder="${F.itemTitlePh}"></div>
        <div class="field"><label for="${k}-price">${F.price}</label><input class="input" id="${k}-price" inputmode="numeric" placeholder="۴۸۰٬۰۰۰"></div>
        <div class="field"><label for="${k}-cat">${F.category}</label><select class="input" id="${k}-cat"><option value="" selected disabled>${F.categoryPh}</option>${S.categories.map((c) => `<option>${c}</option>`).join("")}</select></div>
        <details class="more"><summary>${F.more}</summary><p class="hint">${F.moreBody}</p></details>
        ${U.button(C.buttons.publish, "artist")}
      </form>
    </div>`, "phone");

  // src/components/ArtistProfile: workshop photo (or the user icon), name, craft · city, badge; the story if written;
  // their works under a plain h2 — or, with none yet, EmptyState with a ghost to all works.
  const artistPage = (empty = false) => {
    const a = empty ? { name: "پرستو امینی", craft: "سفالگر", city: "همدان" } : D.artist, W = C.flows.artist;
    return X.frame(empty ? C.flows.labels.artistEmpty : S.labels.artistPage, `
    ${X.header("buyer", { phone: true })}
    <div class="page-pad page-center">
      <header class="profile"><span class="profile__photo">${a.photo ? `<img src="img/${a.photo}.webp" alt="">` : I.user}</span>
        <h1>${a.name}</h1><p class="profile__meta">${a.craft} · ${a.city}</p>${empty ? "" : U.badge()}</header>
      ${a.bio ? `<section class="profile__about"><h2>${S.artistPage.about}</h2><p>${a.bio}</p></section>` : ""}
      <section class="profile__works"><h2>${W.works(a.name)}</h2>
        ${empty ? `<div class="empty-state on-sand"><p>${W.noWorks(a.name)}</p><a class="btn btn--ghost" href="#screens">${W.browseAll}${I.arrow}</a></div>`
          : `<div class="strip__grid">${D.products.filter((p) => p.maker === a.name).map(U.productCard).join("")}</div>`}
      </section>
    </div>`, "phone");
  };

  window.DS.screensArtist = { sell, about, form, artistPage };
})();
