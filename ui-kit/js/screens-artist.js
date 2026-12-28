/* Artist screens: /sell (the rules sheet's own screen), the story step, the first work, and the public artist page. */
(function () {
  const { icons: I, copy: C, data: D, ui: U, shell: X, v2: P, v2screens: V2 } = window.DS;
  const S = C.screen, F = C.form, A = S.about, V = C.v2;

  const sell = () => V2.sell("desktop");

  // A form page: start-aligned title and one column of fields on 7 columns; the side's one primary at its foot.
  // after: anything under the form (the edit page's «حذف این کار»); side "buyer" for a buyer's own form (their name).
  const formPage = (label, head, sub, fields, cta, { after = "", side = "artist" } = {}) => X.frame(label, `
    ${X.header(side)}
    <div class="wrap page"><div class="g">
      <form class="form-screen c7" onsubmit="event.preventDefault()">
        <div class="form-screen__head"><h1>${head}</h1><p class="t-body quiet">${sub}</p></div>
        ${fields}${U.button(cta, side === "artist" ? "artist" : "primary")}
      </form>${after ? `<div class="c7">${after}</div>` : ""}</div></div>`, "phone", { side });
  const field = (id, label, input = `<input id="${id}">`, hint = "") => `<div class="field"><label for="${id}">${label}</label>${input}${hint ? `<span class="field__note">${hint}</span>` : ""}</div>`;

  // src/app/dashboard/about: asked once after sign-up, before the first work; one indigo primary, no verse.
  const about = () => formPage(S.labels.about, A.title, A.sub, `
    ${field("k-craft", A.craft, `<input id="k-craft" placeholder="${A.craftPh}">`)}
    ${field("k-city", `${A.city} <span class="quiet">${F.optional}</span>`, '<input id="k-city">')}
    ${field("k-bio", A.bio, `<textarea class="input" id="k-bio" rows="6">${D.artist.bio}</textarea>`, A.bioHint)}`, A.continue);

  // src/features/works/WorkForm: four required fields, the rest folded away. The photo drop area is the empty 4:5
  // cream frame. more: an artist who already has works sees titleMore / subMore instead of the first-work title.
  const form = (more = false, k = more ? "s2" : "s") => formPage(more ? S.labels.formMore : S.labels.form, more ? F.titleMore : F.title, more ? F.subMore : F.sub, `
    <div class="field"><span class="visually-hidden">${F.photo}</span>
      <label class="upload" for="${k}-photo">${I.image}<span class="t-small">${F.upload}</span></label>
      <input class="visually-hidden" id="${k}-photo" type="file" accept="image/*"><span class="field__note">${F.photoHint}</span></div>
    ${field(`${k}-title`, F.itemTitle, `<input id="${k}-title" placeholder="${F.itemTitlePh}">`)}
    ${field(`${k}-price`, F.price, `<input id="${k}-price" inputmode="numeric" placeholder="۴۸۰٬۰۰۰">`)}
    ${field(`${k}-cat`, F.category, `<select class="input" id="${k}-cat"><option value="" selected disabled>${F.categoryPh}</option>${S.categories.map((c) => `<option>${c}</option>`).join("")}</select>`)}
    <details class="more"><summary>${F.more}</summary><p class="t-small quiet">${F.moreBody}</p></details>`, C.buttons.publish);

  // src/components/ArtistProfile: breadcrumb; square portrait (or the empty frame), name, craft · city, badge; the
  // story; their works in a margin section — or, with none yet, the centred empty state with a text button.
  const artistPage = (empty = false) => {
    const a = empty ? { name: "پرستو امینی", craft: "سفالگر", city: "همدان" } : D.artist, W = C.flows.artist;
    const works = D.products.filter((p) => p.maker === a.name).concat(V.maryamMore, V.extra[2]).map((p) => P.card(p)).join("");
    return X.frame(empty ? C.flows.labels.artistEmpty : S.labels.artistPage, `
    ${X.header("buyer")}
    <div class="wrap">${P.crumbs([V.home, a.name])}
      <header class="g profile">
        <div class="profile__photo c3">${P.frame(a.photo, { sq: true, craft: "user" })}</div>
        <div class="profile__id c6"><h1>${a.name}</h1><p class="t-body quiet">${a.craft} · ${a.city}</p>${empty ? "" : U.badge()}
          ${a.bio ? `<p class="t-lead profile__story">${a.bio}</p>` : ""}</div>
      </header></div>
    ${empty ? `<div class="wrap"><div class="empty-state"><p class="t-body">${W.noWorks(a.name)}</p><a class="b b--txt" href="#screens">${W.browseAll}${I.arrow}</a></div></div>`
      : P.rowSection([W.works(a.name), ""], works)}`, "phone");
  };

  window.DS.screensArtist = { sell, about, form, artistPage, formPage, field };
})();
