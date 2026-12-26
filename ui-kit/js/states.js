/* States and feedback, as in the app: field focus, select, quantity stepper, toast, confirm dialog, address card, scroll arrow. */
(function () {
  const { icons: I, copy: C, ui: U, shell: X } = window.DS;
  const T = C.screen.states;
  const A = C.screen.checkout.addresses[0];

  const body = `
    <div class="grid-auto">
      <div class="specimen stack">
        <span class="kit-label">${T.focus} · <span class="kit-code">2px ink border</span></span>
        <div class="field"><label for="st-focus">${T.recipient}</label><input class="input is-focus" id="st-focus" value="سارا محمدی"></div>
      </div>
      <div class="specimen stack">
        <span class="kit-label">${T.select}</span>
        <div class="field"><label for="st-select">استان</label>
          <select class="input" id="st-select"><option value="" selected disabled>${T.provincePh}</option>${T.provinces.map((p) => `<option>${p}</option>`).join("")}</select></div>
        <div class="picker-demo" aria-hidden="true">${T.provinces.map((p, i) => `<span class="${i === 1 ? "is-chosen" : ""}">${p}</span>`).join("")}</div>
      </div>
      <div class="specimen stack">
        <span class="kit-label">${T.stepper} · ${T.cue}</span>
        <div class="row">${X.stepper(2)}<button type="button" class="scroll-cue scroll-cue--static" aria-label="${C.screen.seeWorks}">${I.down}</button></div>
      </div>
      <div class="specimen stack">
        <span class="kit-label">${T.toast}</span>
        <div class="toast" role="status">${I.check}<span>${T.toastText}</span><button type="button" aria-label="${T.close}">×</button></div>
      </div>
      <div class="specimen sand stack">
        <span class="kit-label">${T.confirm}</span>
        <div class="confirm" role="dialog" aria-label="${T.confirmTitle}">
          <h3>${T.confirmTitle}</h3><p>${T.confirmBody}</p>
          <div class="row">${U.button(T.confirmOk)}${U.button(T.cancel, "text")}</div>
        </div>
      </div>
      <div class="specimen stack">
        <span class="kit-label">${T.address}</span>
        <label class="address-card is-chosen"><input type="radio" checked name="st-addr">
          <span class="address-card__text"><strong>${A.who}</strong><span>${A.where}</span></span>
          <button type="button" class="btn btn--text">${C.screen.checkout.delete}</button></label>
      </div>
    </div>`;

  window.DS.states = () => U.section("states", T.title, body);
})();
