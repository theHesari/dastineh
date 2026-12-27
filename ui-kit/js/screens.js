/* Sample screens: one per built page, in the order a visitor meets them (BRAND-SPEC §12 maps each to its route). */
(function () {
  const { copy: C, ui: U, screensBuyer: B, screensOrder: O, screensArtist: A, screensSystem: Y } = window.DS;
  const body = `
    <div class="frames">${B.chooser()}</div>
    <div class="frames">${B.shop(false)}</div>
    <div class="frames">${B.work()}</div>
    <div class="frames frames--phones">${B.shop(true)}${A.artistPage()}</div>
    <div class="frames">${Y.occasion()}</div>
    <div class="frames">${O.cart()}</div>
    <div class="frames">${O.checkout()}</div>
    <div class="frames frames--phones">${Y.emptyCart()}${Y.notFound()}</div>
    <div class="frames">${O.payment()}</div>
    <div class="frames frames--phones">${Y.error()}</div>
    <div class="frames">${A.sell()}</div>
    <div class="frames frames--phones">${A.about()}${A.form()}</div>
    <div class="frames">${window.DS.screensAccount.account(true)}</div>
    <div class="frames">${window.DS.screensAccount.account(false)}</div>
    <div class="frames">${Y.team()}</div>`;
  window.DS.screens = () => U.section("screens", C.kit.screens, body);
})();
