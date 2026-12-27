/* Order screens, built like the app: basket (/cart), delivery (/checkout), payment not active yet. */
(function () {
  const { icons: I, copy: C, data: D, ui: U, shell: X } = window.DS;
  const S = C.screen;
  const fa = new Intl.NumberFormat("fa-IR");
  const lines = [[D.products[0], 2], [D.products[3], 1]];
  const total = lines.reduce((t, [p, n]) => t + p.price * n, 0);

  // src/features/cart/CartView: one clean list — photo, title, maker, unit price, stepper, remove, line total.
  const cart = () => X.frame(S.labels.cart, `
    ${X.header("buyer", { cartCount: 3 })}
    <div class="page-pad page-center"><h1>${S.cart.title}</h1>
      <div class="cart">
        <ul class="cart__list">${lines.map(([p, n]) => `
          <li class="cart-line">
            <img class="cart-line__thumb" src="img/${p.img}.webp" alt="">
            <div class="cart-line__info"><a href="#screens">${p.title}</a><span>${p.maker}</span><span>${S.cart.unit}: ${U.price(p.price)}</span></div>
            <div class="cart-line__controls">${X.stepper(n)}<button type="button" class="btn btn--text">${S.cart.remove}</button></div>
            <span class="cart-line__total">${U.price(p.price * n)}</span>
          </li>`).join("")}
        </ul>
        <div class="cart__summary"><span>${S.cart.count}</span><strong>${S.cart.total}: ${U.price(total)}</strong>${U.button(S.cart.continue)}</div>
      </div>
    </div>`);

  // src/features/checkout/AddressForm: six short fields on cream; province is a select; outline save, text cancel.
  const F = C.flows.address;
  const addressForm = () => `
    <form class="address-form" onsubmit="event.preventDefault()">
      <div class="field"><label for="a-recipient">${F.recipient}</label><input class="input" id="a-recipient"></div>
      <div class="field"><label for="a-phone">${F.phone}</label><input class="input" id="a-phone" type="tel" dir="ltr"></div>
      <div class="address-form__pair">
        <div class="field"><label for="a-province">${F.province}</label><select class="input" id="a-province"><option value="" selected disabled>${F.provincePh}</option>${F.provinces.map((p) => `<option>${p}</option>`).join("")}</select></div>
        <div class="field"><label for="a-city">${F.city}</label><input class="input" id="a-city"></div>
      </div>
      <div class="field"><label for="a-street">${F.street}</label><textarea class="input" id="a-street" rows="2" placeholder="${F.streetPh}"></textarea></div>
      <div class="field"><label for="a-postal">${F.postalCode}</label><input class="input" id="a-postal" inputmode="numeric" dir="ltr"><span class="hint">${F.postalHint}</span></div>
      <div class="row">${U.button(F.save, "outline")}${U.button(F.cancel, "text")}</div>
    </form>`;

  // src/features/checkout/CheckoutFlow: saved addresses as radio cards (newest chosen), then a sticky summary card.
  // adding: «افزودن نشانی تازه» opened into AddressForm.
  const checkout = (adding = false) => X.frame(adding ? C.flows.labels.checkoutAdd : S.labels.checkout, `
    ${X.header("buyer", { cartCount: 3 })}
    <div class="page-pad page-center"><h1>${S.checkout.title}</h1>
      <div class="checkout">
        <section class="checkout__address"><h2>${S.checkout.addressTitle}</h2>
          <fieldset class="address-cards">${S.checkout.addresses.map((a, i) => `
            <label class="address-card ${i === 0 ? "is-chosen" : ""}"><input type="radio" name="kit-addr" ${i === 0 ? "checked" : ""}>
              <span class="address-card__text"><strong>${a.who}</strong><span>${a.where}</span></span>
              <button type="button" class="btn btn--text">${S.checkout.delete}</button></label>`).join("")}
          </fieldset>
          ${adding ? addressForm() : `<button type="button" class="btn btn--ghost">${S.checkout.addNew}${I.arrow}</button>`}
        </section>
        <aside class="checkout__summary"><h2>${S.checkout.summary}</h2>
          <ul>${lines.map(([p, n]) => `<li><span>${p.title} × ${fa.format(n)}</span><span>${U.price(p.price * n)}</span></li>`).join("")}</ul>
          <p class="checkout__total">${S.cart.count}، ${S.cart.total}: ${U.price(total)}</p>
          <a class="btn btn--text" href="#screens">${S.checkout.editCart}</a>
          ${U.button(S.checkout.pay, "primary btn--block")}
        </aside>
      </div>
    </div>`);

  // CheckoutFlow, two states of the summary card: prices failed to load (error Alert + outline retry; «پرداخت» stays
  // disabled until they arrive), and «پرداخت» busy (disabled, aria-busy) while the order is being recorded.
  const end = (busy) => `<p class="checkout__total">${S.cart.count}، ${S.cart.total}: ${U.price(total)}</p>
    <a class="btn btn--text" href="#screens">${S.checkout.editCart}</a>
    <button type="button" class="btn btn--primary btn--block" disabled ${busy ? 'aria-busy="true"' : ""}>${S.checkout.pay}</button>`;
  const summaryStates = () => `<div class="grid-auto checkout-states adm-feedback">
    <div class="specimen stack"><span class="kit-label">${S.labels.summaryError}</span>
      <aside class="checkout__summary"><h2>${S.checkout.summary}</h2>
        <div class="checkout__note"><div class="alert alert--error" role="status">${I.error}<div><strong>${S.cart.loadFailed}</strong></div></div>${U.button(S.cart.retry, "outline")}</div>${end(false)}</aside></div>
    <div class="specimen stack"><span class="kit-label">${S.labels.payBusy}</span>
      <aside class="checkout__summary"><h2>${S.checkout.summary}</h2>
        <ul>${lines.map(([p, n]) => `<li><span>${p.title} × ${fa.format(n)}</span><span>${U.price(p.price * n)}</span></li>`).join("")}</ul>${end(true)}</aside></div></div>`;

  // src/app/checkout/unavailable (Notice): one drawing (Open Doodles), title and text, then the primary and a ghost.
  const payment = () => X.frame(S.labels.payment, `
    ${X.header("buyer", { cartCount: 3 })}
    <div class="notice">
      <img class="notice__art" src="img/waiting.svg" alt="">
      <div class="notice__text"><h1>${C.payment.title}</h1><p>${C.payment.body}</p></div>
      <div class="row"><a class="btn btn--primary" href="#screens">${C.payment.back}</a><a class="btn btn--ghost" href="#screens">${C.payment.browse}${I.arrow}</a></div>
    </div>`);

  window.DS.screensOrder = { cart, checkout, payment, summaryStates };
})();
