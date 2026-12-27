/* States and feedback, as in the app: field focus, select, quantity stepper, toast, confirm dialog, address card,
   the verification panel's states and the product page while it loads. */
(function () {
  const { icons: I, copy: C, ui: U, shell: X, v2: P } = window.DS;
  const T = C.screen.states;
  const A = C.screen.checkout.addresses[0];
  const V = C.flows.verification, L = C.flows.states, p = window.DS.data.products[0];

  // src/features/verification/VerificationPanel: not asked yet, waiting for the sample, declined with the team's reason.
  const verify = (title, body) => `<div class="specimen stack"><span class="kit-label">${L.verification} · ${title}</span><div class="acc-verify">${body}</div></div>`;
  const outline = (t) => `<div class="scr--sell">${U.button(t, "outline")}</div>`;
  const verifyStates = `
      ${verify(V.request, `<p>${V.intro}</p>${outline(V.request)}`)}
      ${verify(V.status.requested, `<p class="acc-status" role="status">${I.image}<span>${V.status.requested}</span></p>`)}
      ${verify(V.status.declined, `<p class="acc-status" role="status">${I.error}<span>${V.status.declined}</span><span class="acc-status__reason">${V.reasonBy(V.sampleReason)}</span></p>${outline(V.again)}`)}`;
  // src/components/WorkDetail/WorkDetailSkeleton: aria-busy, two columns; the card's photo carries over when there is one.
  const skeleton = (img) => `<div class="skeleton" aria-busy="true"><div class="skeleton__media">${img ? P.frame(p.img) : '<div class="ph"></div>'}</div><div></div></div>`;
  const loading = `<div class="specimen stack"><span class="kit-label">${L.skeleton} · ${L.withPhoto}</span>${skeleton(true)}</div>
      <div class="specimen stack"><span class="kit-label">${L.skeleton} · ${L.noPhoto}</span>${skeleton(false)}</div>`;

  // src/components/Toaster on phones: the region sits under the header (top: header height + s-2), never over the
  // add-to-basket row at the bottom.
  const toastPhone = `<div class="frames frames--phones">${X.frame(T.toastPhone, `<div class="toast-host">${X.header("buyer", { cartCount: 1 })}
      <div class="toast-region"><div class="toast" role="status">${I.check}<span>${T.toastText}</span><button type="button" aria-label="${T.close}">×</button></div></div>
      <div class="wrap page toast-page">${P.frame(p.img)}<h1 class="t-title">${p.title}</h1>${U.price(p.price)}${U.button(C.buttons.addToCart, "primary")}</div></div>`, "phone", { foot: false })}</div>`;

  const body = `
    <div class="grid-auto">
      <div class="specimen stack">
        <span class="kit-label">${T.focus} · <span class="kit-code">2px ink border</span></span>
        <div class="field is-focus"><label for="st-focus">${T.recipient}</label><input id="st-focus" value="سارا محمدی"></div>
      </div>
      <div class="specimen stack">
        <span class="kit-label">${T.select}</span>
        <div class="field"><label for="st-select">استان</label>
          <select class="input" id="st-select"><option value="" selected disabled>${T.provincePh}</option>${T.provinces.map((p) => `<option>${p}</option>`).join("")}</select></div>
        <div class="picker-demo" aria-hidden="true">${T.provinces.map((p, i) => `<span class="${i === 1 ? "is-chosen" : ""}">${p}</span>`).join("")}</div>
      </div>
      <div class="specimen stack">
        <span class="kit-label">${T.stepper}</span>
        <div class="row">${X.stepper(2)}</div>
      </div>
      <div class="specimen stack">
        <span class="kit-label">${T.toast}</span>
        <div class="toast" role="status">${I.check}<span>${T.toastText}</span><button type="button" aria-label="${T.close}">×</button></div>
      </div>
      <div class="specimen cream stack">
        <span class="kit-label">${T.confirm}</span>
        <div class="confirm" role="dialog" aria-label="${T.confirmTitle}">
          <h3>${T.confirmTitle}</h3><p>${T.confirmBody}</p>
          <div class="row">${U.button(T.confirmOk)}${U.button(T.cancel, "text")}</div>
        </div>
      </div>
      <div class="specimen stack">
        <span class="kit-label">${T.address}</span>
        <label class="address-card is-chosen"><input type="radio" checked name="st-addr">
          <span class="address-card__text"><strong class="t-small">${A.who}</strong><span class="t-small quiet">${A.where}</span></span>
          ${U.button(C.screen.checkout.delete, "text")}</label>
      </div>
      ${verifyStates}
      ${loading}
    </div>
    ${toastPhone}`;

  window.DS.states = () => U.section("states", T.title, body);
})();
