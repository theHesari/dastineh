/* Shared pieces for the sample screens: the site header, a device frame, small parts used on several pages. */
(function () {
  const { icons: I, copy: C, ui: U } = window.DS;
  const S = C.screen;

  // As src/components/SiteHeader: seal + brand line, the side switch, cart and account. Phones hide the labels.
  const header = (side = "buyer", { phone = false, cartCount = 0 } = {}) => {
    const switchLink = side === "buyer" ? S.nav.toSell : side === "artist" ? S.nav.toShop : "";
    const badge = cartCount ? `<span class="cart-count">${new Intl.NumberFormat("fa-IR").format(cartCount)}</span>` : "";
    return `
      <header class="site-head ${phone ? "site-head--phone" : ""}">
        <span class="site-head__brand">${I.seal(C.name)}${phone ? "" : `<span class="brand-line">${C.brandLine}</span>`}</span>
        <nav class="site-head__actions">
          ${switchLink ? `<a class="switch" href="#screens">${switchLink}</a>` : ""}
          <a class="head-link" href="#screens">${I.cart}<span class="${phone ? "visually-hidden" : ""}">${C.nav.cart}</span>${badge}</a>
          <a class="head-link" href="#screens">${I.user}<span class="${phone ? "visually-hidden" : ""}">${S.nav.account}</span></a>
        </nav>
      </header>`;
  };

  // A device frame: desktop frames stand for a 1280 × 800 window, phones for 390 × 760 (see --vh in screens.css).
  const frame = (label, body, kind = "desktop") => `
    <div class="frame frame--${kind}">
      <div class="frame__label">${label.replace(/(\/[\w/[\]-]*)/, '<bdi dir="ltr">$1</bdi>')}</div>
      <div class="frame__screen">${body}</div>
    </div>`;

  const stepper = (n = 1) => `
    <span class="stepper" role="group" aria-label="${C.cartQty ?? "تعداد"}">
      <button type="button" aria-label="یکی کمتر">−</button><output>${new Intl.NumberFormat("fa-IR").format(n)}</output><button type="button" aria-label="یکی بیشتر">+</button>
    </span>`;

  const strip = (count, title = C.strip) => `
    <section class="strip"><h2>${title}</h2>
      <div class="strip__grid">${window.DS.data.products.slice(0, count).map(U.productCard).join("")}</div>
    </section>`;

  window.DS.shell = { header, frame, stepper, strip };
})();
