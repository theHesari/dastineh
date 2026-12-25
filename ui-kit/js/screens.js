/* Sample screens: homepage (desktop + mobile), artist first-work form, payment notice. */
(function () {
  const { icons: I, copy: C, data: D, ui: U } = window.DS;
  const H = C.hero;
  const F = C.form;

  const header = () => `
    <header class="site-head">
      <div class="site-head__brand">${U.lockup()}<span class="brand-line">${C.brandLine}</span></div>
      <nav class="site-head__actions">
        <a class="btn btn--text" href="#screens">${I.cart}<span>${C.nav.cart}</span></a>
        <a class="btn btn--text" href="#screens">${I.user}<span>${C.nav.signIn}</span></a>
      </nav>
    </header>`;

  const hero = (id) => `
    <div class="hero">
      <div class="hero__half hero__half--buyer">
        ${U.verse(H.buyerVerse, H.buyerPoet, "hero")}
        ${U.search(id)}
        <div class="hero__group"><span class="kit-label">${H.occasionsLabel}</span>${U.chips(H.occasions)}</div>
        <div class="hero__group"><span class="kit-label">${H.spacesLabel}</span>${U.chips(H.spaces)}</div>
      </div>
      <div class="hero__half hero__half--artist">
        ${U.verse(H.artistVerse, H.artistPoet, "hero")}
        <ol class="steps">${H.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
        <div>${U.button(H.startSelling, "artist")}</div>
      </div>
    </div>`;

  const strip = (count) => `
    <div class="strip">
      <h3>${C.strip}</h3>
      <div class="strip__grid">${D.products.slice(0, count).map(U.productCard).join("")}</div>
    </div>`;

  const home = (variant) => {
    const desktop = variant === "desktop";
    return `
      <div class="frame frame--${desktop ? "desktop" : "phone"}">
        <div class="frame__label">${desktop ? C.screens.homeDesktop : C.screens.homeMobile}</div>
        ${header()}${hero(variant)}${strip(desktop ? 4 : 2)}
      </div>`;
  };

  const form = () => `
    <div class="frame frame--phone">
      <div class="frame__label">${C.screens.form}</div>
      <div class="form-screen">
        <div class="progress" aria-hidden="true"><span class="is-done"></span><span class="is-done"></span><span></span></div>
        <div class="form-screen__head"><h2>${F.title}</h2><p>${F.sub}</p></div>
        <div class="field"><span class="visually-hidden">${F.photo}</span>
          <label class="upload" for="s-photo">${I.image}<span>${F.upload}</span></label>
          <input class="visually-hidden" id="s-photo" type="file" accept="image/*">
          <span class="hint">${F.photoHint}</span></div>
        <div class="field"><label for="s-title">${F.itemTitle}</label><input class="input" id="s-title" placeholder="${F.itemTitlePh}"></div>
        <div class="field"><label for="s-price">${F.price}</label><input class="input" id="s-price" inputmode="numeric" placeholder="۴۸۰٬۰۰۰"></div>
        <div class="field"><label for="s-cat">${F.category}</label><input class="input" id="s-cat" placeholder="${F.categoryPh}"></div>
        <details class="more"><summary>${F.more}</summary><p class="hint">${F.moreBody}</p></details>
        ${U.button(C.buttons.publish, "artist btn--block")}
      </div>
    </div>`;

  const payment = () => `
    <div class="frame">
      <div class="frame__label">${C.screens.payment}</div>
      <div class="notice">
        ${I.seal(C.name)}
        <h2>${C.payment.title}</h2>
        <p>${C.payment.body}</p>
        <div class="row">
          <a class="btn btn--primary" href="#screens">${C.payment.back}</a>
          <a class="btn btn--text" href="#screens">${C.payment.browse}</a>
        </div>
      </div>
    </div>`;

  const body = `
    <div class="frames">${home("desktop")}</div>
    <div class="frames frames--split">${payment()}${home("mobile")}</div>
    <div class="frames">${form()}</div>`;

  window.DS.screens = () => U.section("screens", C.kit.screens, body);
})();
