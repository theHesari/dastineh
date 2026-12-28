/* The kit's component sections beyond the rules sheet's «اجزا» (buttons, fields, search, chips, cards, pills and the
   band live there, once): select, textarea, upload and stepper; the verified badge, the maker line, alerts, the verse. */
(function () {
  const { icons: I, copy: C, data: D, ui: U, shell: X, v2: P } = window.DS;
  const K = C.kit, F = C.form;

  const controls = () => U.section("controls", K.controls, `
    <div class="grid-auto">
      <div class="specimen stack">
        <div class="field"><label for="f-cat">${F.category}</label><select class="input" id="f-cat"><option value="" selected disabled>${F.categoryPh}</option>${C.hero.spaces.map((t) => `<option>${t}</option>`).join("")}</select></div>
        <div class="field"><label for="f-bio">${C.screen.about.bio}</label><textarea class="input" id="f-bio" rows="3"></textarea><span class="field__note">${C.screen.about.bioHint}</span></div>
      </div>
      <div class="specimen stack">
        <span class="kit-label">${F.photo}</span>
        <label class="upload" for="f-photo">${I.image}<span class="t-small">${F.upload}</span></label><input class="visually-hidden" id="f-photo" type="file" accept="image/*">
      </div>
      <div class="specimen stack">
        <span class="kit-label">${C.screen.states.stepper}</span><div class="row">${X.stepper(1)}</div>
      </div>
    </div>`);

  const alert = (kind, icon, [title, body]) =>
    `<div class="alert alert--${kind}" role="status">${icon}<div><strong>${title}</strong>${body}</div></div>`;

  const content = () => U.section("content", K.content, `
    <div class="grid-auto">
      <div class="specimen stack">
        <span class="kit-label">${C.badge}</span>${U.badge()}<p class="t-caption quiet">${C.badgeNote}</p>
      </div>
      <div class="specimen stack">
        <div class="maker">${P.frame(D.artist.photo, { sq: true })}
          <div class="maker__id"><span class="t-body t-strong">${D.artist.name}</span><span class="t-caption quiet">${D.artist.craft} · ${D.artist.city}</span></div></div>
      </div>
      <div class="specimen stack">
        ${alert("success", I.check, C.alerts.success)}
        ${alert("warning", I.warn, C.alerts.warning)}
        ${alert("error", I.error, C.alerts.error)}
      </div>
      <div class="specimen stack">
        ${U.verse(C.hero.buyerVerse, C.hero.buyerPoet, "quiet")}
        ${I.stroke}
      </div>
    </div>`);

  window.DS.components = () => controls() + content();
})();
