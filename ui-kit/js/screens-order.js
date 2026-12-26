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

  // src/features/checkout/CheckoutFlow: saved addresses as radio cards (newest chosen), then a sticky summary card.
  const checkout = () => X.frame(S.labels.checkout, `
    ${X.header("buyer", { cartCount: 3 })}
    <div class="page-pad page-center"><h1>${S.checkout.title}</h1>
      <div class="checkout">
        <section class="checkout__address"><h2>${S.checkout.addressTitle}</h2>
          <fieldset class="address-cards">${S.checkout.addresses.map((a, i) => `
            <label class="address-card ${i === 0 ? "is-chosen" : ""}"><input type="radio" name="kit-addr" ${i === 0 ? "checked" : ""}>
              <span class="address-card__text"><strong>${a.who}</strong><span>${a.where}</span></span>
              <button type="button" class="btn btn--text">${S.checkout.delete}</button></label>`).join("")}
          </fieldset>
          <button type="button" class="btn btn--outline">${S.checkout.addNew}</button>
        </section>
        <aside class="checkout__summary"><h2>${S.checkout.summary}</h2>
          <ul>${lines.map(([p, n]) => `<li><span>${p.title} × ${fa.format(n)}</span><span>${U.price(p.price * n)}</span></li>`).join("")}</ul>
          <p class="checkout__total">${S.cart.count}، ${S.cart.total}: ${U.price(total)}</p>
          <a class="btn btn--text" href="#screens">${S.checkout.editCart}</a>
          ${U.button(S.checkout.pay, "primary btn--block")}
        </aside>
      </div>
    </div>`);

  // src/app/checkout/unavailable: one drawing (Open Doodles), title, text and two actions, close together.
  const payment = () => X.frame(S.labels.payment, `
    ${X.header("buyer", { cartCount: 3 })}
    <div class="notice">
      <img class="notice__art" src="img/waiting.svg" alt="">
      <h1>${C.payment.title}</h1>
      <p>${C.payment.body}</p>
      <div class="row"><a class="btn btn--primary" href="#screens">${C.payment.back}</a><a class="btn btn--text" href="#screens">${C.payment.browse}</a></div>
    </div>`);

  window.DS.screensOrder = { cart, checkout, payment };
})();
