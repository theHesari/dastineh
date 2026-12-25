/* Component sections: controls and content. */
(function () {
  const { icons: I, copy: C, data: D, ui: U } = window.DS;
  const K = C.kit;
  const B = C.buttons;
  const F = C.form;

  const buttons = `
    <div class="grid-auto">
      <div class="specimen stack">
        <span class="kit-label">${K.buyerSide} · <span class="kit-code">seal</span></span>
        <div class="row">${U.button(B.addToCart)}${U.button(B.details, "outline")}${U.button(B.details, "text")}</div>
      </div>
      <div class="specimen stack">
        <span class="kit-label">${K.artistSide} · <span class="kit-code">indigo</span></span>
        <div class="row">${U.button(B.publish, "artist")}${U.button(B.details, "artist-outline")}</div>
      </div>
      <div class="specimen stack">
        <span class="kit-label">${B.disabled} · ${B.focus}</span>
        <div class="row">${U.button(B.publish, "primary", "disabled")}${U.button(B.addToCart, "primary is-focus")}</div>
      </div>
      <div class="specimen stack">
        <span class="kit-label">${B.ghost} · <span class="kit-code">ghost</span></span>
        <div class="row">
          <button type="button" class="btn btn--ghost"><span>${C.chooserDoors.buyer}</span>${I.arrow}</button>
          <button type="button" class="btn btn--ghost-artist"><span>${C.chooserDoors.artist}</span>${I.arrow}</button>
        </div>
      </div>
      <div class="specimen indigo stack on-dark">
        <span class="kit-label" style="color:var(--paper)">${B.focus} · ${K.onDark}</span>
        <div class="row">${U.button(B.details, "artist-outline is-focus")}</div>
      </div>
    </div>`;

  const fields = `
    <div class="grid-auto">
      <div class="specimen stack">
        <div class="field"><label for="f-title">${F.itemTitle}</label><input class="input" id="f-title" placeholder="${F.itemTitlePh}"></div>
        <div class="field has-error"><label for="f-price">${F.price}</label>
          <input class="input" id="f-price" value="چهارصد" aria-invalid="true" aria-describedby="f-price-e">
          <span class="error-msg" id="f-price-e">${I.error}${F.priceError}</span></div>
      </div>
      <div class="specimen stack">
        <span class="kit-label">${C.hero.search}</span>${U.search("kit")}
        <span class="kit-label">${C.hero.occasionsLabel}</span>
        <div class="chips"><button type="button" class="chip" aria-pressed="true">${C.hero.occasions[0]}</button>
          ${C.hero.occasions.slice(1).map((t) => `<button type="button" class="chip" aria-pressed="false">${t}</button>`).join("")}</div>
      </div>
      <div class="specimen sand stack on-sand">
        <span class="kit-label">${K.onSand} · <span class="kit-code">stone border</span></span>
        <div class="field"><label for="f-sand">${F.category}</label><input class="input" id="f-sand" placeholder="${F.categoryPh}"></div>
        ${U.chips(C.hero.spaces)}
      </div>
    </div>`;

  const controls = () => U.section("controls", K.controls, buttons + fields);

  const alert = (kind, icon, [title, body]) =>
    `<div class="alert alert--${kind}" role="status">${icon}<div><strong>${title}</strong>${body}</div></div>`;

  const content = () => U.section("content", K.content, `
    <div class="strip__grid" style="display:grid;gap:var(--s-5) var(--s-4);grid-template-columns:repeat(auto-fill,minmax(min(100%,180px),1fr))">
      ${D.products.map(U.productCard).join("")}
    </div>
    <div class="grid-auto">
      <div class="specimen stack">
        <span class="kit-label">${C.badge}</span>${U.badge()}<p class="badge-note">${C.badgeNote}</p>
      </div>
      <div class="specimen stack">
        <div class="artist">
          <span class="artist__photo">${I.user}</span>
          <span class="artist__info">
            <span class="artist__name">${D.artist.name}</span>
            <span class="artist__meta">${D.artist.craft} · ${D.artist.city}</span>
            <span class="artist__sign">${D.artist.name}</span>
          </span>
        </div>
      </div>
      <div class="specimen stack">
        ${alert("success", I.check, C.alerts.success)}
        ${alert("warning", I.warn, C.alerts.warning)}
        ${alert("error", I.error, C.alerts.error)}
      </div>
    </div>
    <div class="grid-auto">
      <div class="empty on-sand"><p>${C.empty.text(C.empty.term)}</p>${U.chips(C.hero.occasions)}</div>
      <div class="specimen cream stack">
        ${U.verse(C.hero.buyerVerse, C.hero.buyerPoet, "quiet")}
        ${I.stroke}
        <ol class="steps">${C.hero.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
      </div>
    </div>`);

  window.DS.components = () => controls() + content();
})();
