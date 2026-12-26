/* Artist screens, built like the app: /sell, the story step, the first work, and the public artist page. */
(function () {
  const { icons: I, copy: C, data: D, ui: U, shell: X } = window.DS;
  const H = C.hero, S = C.screen, F = C.form, A = S.about;

  // src/components/SellPitch + SellProcess + SellTerms: same opening as /shop (air, verse, one indigo action),
  // then the process as a connected flow that forks into two outcomes, the reasons, and the terms.
  const sell = () => X.frame(S.labels.sell, `
    ${X.header("artist")}
    <section class="sell-hero">${U.verse(H.artistVerse, H.artistPoet, "hero")}${U.button(H.startSelling, "artist")}</section>
    <section class="sell-section"><h2>${S.sell.processTitle}</h2>
      <ol class="flow">${S.sell.steps.map(([t, b], i) => `
        <li class="flow__step"><span class="flow__icon">${[I.user, I.image, I.spark][i]}</span>
          <h3>${t}${i === 2 ? `<span class="soon">${S.sell.soon}</span>` : ""}</h3><p>${b}</p></li>`).join("")}
      </ol>
      <div class="flow__outcomes">${S.sell.outcomes.map(([t, b], i) => `
        <div class="flow__step"><span class="flow__icon flow__icon--ink">${i ? I.seal(C.name) : I.check}</span><h3>${t}</h3><p>${b}</p></div>`).join("")}
      </div>
    </section>
    <section class="sell-section"><h2>${S.sell.whyTitle}</h2>
      <div class="why">${S.sell.why.map(([t, b]) => `<div><h3>${t}</h3><p>${b}</p></div>`).join("")}</div>
    </section>
    <section class="sell-section terms"><h2>${S.sell.termsTitle}</h2>
      <h3>${S.sell.plansTitle}</h3>
      <div class="plans">${S.sell.plans.map(([n, m, pct]) => `
        <div class="plan"><span class="plan__name">${n}</span><span class="plan__amount">${m} <small>${S.sell.perMonth}</small></span><span class="plan__pct">${pct}</span></div>`).join("")}
      </div>
      <div class="terms__items">${S.sell.items.map(([t, b]) => `<div class="terms__item"><h3>${t}</h3><p>${b}</p></div>`).join("")}</div>
    </section>`);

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

  // src/components/ArtistProfile: workshop photo, name, craft and city, badge; the story; their works.
  const artistPage = () => X.frame(S.labels.artistPage, `
    ${X.header("buyer", { phone: true })}
    <div class="page-pad page-center">
      <header class="profile"><span class="profile__photo"><img src="img/${D.artist.photo}.webp" alt=""></span>
        <h1>${D.artist.name}</h1><p class="profile__meta">${D.artist.craft} · ${D.artist.city}</p>${U.badge()}</header>
      <section class="profile__about"><h2>${S.artistPage.about}</h2><p>${D.artist.bio}</p></section>
      ${X.strip(2, S.artistPage.works)}
    </div>`, "phone");

  window.DS.screensArtist = { sell, about, form, artistPage };
})();
