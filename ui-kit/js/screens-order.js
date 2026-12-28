/* Order screens, built like the app: basket (/cart), delivery (/checkout), payment not active yet.
   Start-aligned on the 12-column grid; one primary per screen; thumbnails in the square cream frame. */
(function () {
  const { icons: I, copy: C, data: D, ui: U, shell: X, v2: P } = window.DS;
  const S = C.screen;
  const fa = new Intl.NumberFormat("fa-IR");
  const lines = [[D.products[0], 2], [D.products[3], 1]];
  const total = lines.reduce((t, [p, n]) => t + p.price * n, 0);
  const title = (t) => `<div class="g page-title"><h1 class="c12">${t}</h1></div>`;

  // src/features/cart/CartView: one flat list — photo, title, maker, unit price, stepper, remove, line total.
  // Accent moments: the logo and «ادامه‌ی خرید».
  const cart = () => X.frame(S.labels.cart, `
    ${X.header("buyer", { cartCount: 3 })}
    <div class="wrap page">${title(S.cart.title)}
      <div class="g"><div class="cart c9">
        <ul class="cart__list">${lines.map(([p, n]) => `
          <li class="cart-line">
            <a class="cart-line__thumb" href="#screens">${P.frame(p.img, { sq: true })}</a>
            <div class="cart-line__info"><a class="t-small t-strong" href="#screens">${p.title}</a><span class="t-caption quiet">${p.maker}</span><span class="t-caption quiet">${S.cart.unit}: ${U.price(p.price)}</span></div>
            <div class="cart-line__controls">${X.stepper(n)}${U.button(S.cart.remove, "text")}</div>
            <span class="cart-line__total">${U.price(p.price * n)}</span>
          </li>`).join("")}
        </ul>
        <div class="cart__summary"><span class="t-small quiet">${S.cart.count}</span><span class="cart__total">${S.cart.total}: ${U.price(total)}</span>${U.button(S.cart.continue)}</div>
      </div></div>
    </div>`);

  // src/features/checkout/AddressForm: six short fields; province is a select; secondary save, text cancel.
  const F = C.flows.address;
  const field = (id, label, input = `<input id="${id}">`, hint = "") => `<div class="field"><label for="${id}">${label}</label>${input}${hint ? `<span class="field__note">${hint}</span>` : ""}</div>`;
  const addressForm = () => `
    <form class="address-form" onsubmit="event.preventDefault()">
      ${field("a-recipient", F.recipient)}${field("a-phone", F.phone, '<input id="a-phone" type="tel" dir="ltr">')}
      <div class="address-form__pair">
        ${field("a-province", F.province, `<select class="input" id="a-province"><option value="" selected disabled>${F.provincePh}</option>${F.provinces.map((p) => `<option>${p}</option>`).join("")}</select>`)}
        ${field("a-city", F.city)}
      </div>
      ${field("a-street", F.street, `<textarea class="input" id="a-street" rows="2" placeholder="${F.streetPh}"></textarea>`)}
      ${field("a-postal", F.postalCode, '<input id="a-postal" inputmode="numeric" dir="ltr">', F.postalHint)}
      <div class="row">${U.button(F.save, "outline")}${U.button(F.cancel, "text")}</div>
    </form>`;

  const summaryLines = () => `<ul>${lines.map(([p, n]) => `<li><span>${p.title} × ${fa.format(n)}</span>${U.price(p.price * n)}</li>`).join("")}</ul>`;

  // src/features/checkout/CheckoutFlow: saved addresses as radio cards (newest chosen) │ the order summary.
  // adding: «افزودن نشانی تازه» opened into AddressForm. Accent moments: the logo and «پرداخت».
  const checkout = (adding = false) => X.frame(adding ? C.flows.labels.checkoutAdd : S.labels.checkout, `
    ${X.header("buyer", { cartCount: 3 })}
    <div class="wrap page">${title(S.checkout.title)}
      <div class="g checkout">
        <section class="checkout__address c7"><h2 class="t-body t-strong">${S.checkout.addressTitle}</h2>
          <fieldset class="address-cards">${S.checkout.addresses.map((a, i) => `
            <label class="address-card ${i === 0 ? "is-chosen" : ""}"><input type="radio" name="kit-addr-${adding ? "a" : "b"}" ${i === 0 ? "checked" : ""}>
              <span class="address-card__text"><strong class="t-small">${a.who}</strong><span class="t-small quiet">${a.where}</span></span>
              ${U.button(S.checkout.delete, "text")}</label>`).join("")}
          </fieldset>
          ${adding ? addressForm() : `<a class="b b--txt" href="#screens">${S.checkout.addNew}${I.arrow}</a>`}
        </section>
        <aside class="checkout__summary c5"><h2 class="t-body t-strong">${S.checkout.summary}</h2>
          ${summaryLines()}
          <p class="checkout__total">${S.cart.count}، ${S.cart.total}: ${U.price(total)}</p>
          <a class="b b--txt" href="#screens">${S.checkout.editCart}</a>
          ${U.button(S.checkout.pay, "primary btn--block")}
        </aside>
      </div>
    </div>`);

  // CheckoutFlow, two states of the summary: prices failed to load (error Alert + secondary retry; «پرداخت» disabled
  // until they arrive), and «پرداخت» busy (disabled, aria-busy) while the order is being recorded.
  const end = (busy) => `<p class="checkout__total">${S.cart.count}، ${S.cart.total}: ${U.price(total)}</p>
    <a class="b b--txt" href="#screens">${S.checkout.editCart}</a>
    <button type="button" class="b b--pri b--full" disabled ${busy ? 'aria-busy="true"' : ""}>${S.checkout.pay}</button>`;
  const summaryStates = () => `<div class="grid-auto checkout-states adm-feedback">
    <div class="specimen stack"><span class="kit-label">${S.labels.summaryError}</span>
      <aside class="checkout__summary"><h2 class="t-body t-strong">${S.checkout.summary}</h2>
        <div class="checkout__note"><div class="alert alert--error" role="status">${I.error}<div><strong>${S.cart.loadFailed}</strong></div></div>${U.button(S.cart.retry, "outline")}</div>${end(false)}</aside></div>
    <div class="specimen stack"><span class="kit-label">${S.labels.payBusy}</span>
      <aside class="checkout__summary"><h2 class="t-body t-strong">${S.checkout.summary}</h2>${summaryLines()}${end(true)}</aside></div></div>`;

  // src/app/checkout/unavailable (Notice, a system page: centred): drawing, title and text, the primary and a text button.
  const payment = () => X.frame(S.labels.payment, `
    ${X.header("buyer", { cartCount: 3 })}
    <div class="notice">
      <img class="notice__art" src="img/waiting.svg" alt="">
      <div class="notice__text"><h1>${C.payment.title}</h1><p class="t-body quiet">${C.payment.body}</p></div>
      <div class="row"><a class="b b--pri" href="#screens">${C.payment.back}</a><a class="b b--txt" href="#screens">${C.payment.browse}${I.arrow}</a></div>
    </div>`);

  window.DS.screensOrder = { cart, checkout, payment, summaryStates };
})();
