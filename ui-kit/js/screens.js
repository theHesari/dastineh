/* Sample screens: one per built page, in the order a visitor meets them (BRAND-SPEC §12 maps each to its route). */
(function () {
  const { copy: C, ui: U, screensBuyer: B, screensOrder: O, screensArtist: A, screensSystem: Y, screensFlows: F,
    screensAccount: K, screensAccountEdit: E, screensAdmin: M, screensAdminTeam: T, screensAdminDetail: D, screensAdminPeople: P } = window.DS;
  const body = `
    <div class="frames">${B.chooser()}</div>
    <div class="frames">${B.shop(false)}</div>
    <div class="frames">${F.search()}</div>
    <div class="frames frames--phones">${F.searchEmpty()}${B.shop(true)}</div>
    <div class="frames">${B.work()}</div>
    <div class="frames frames--phones">${B.work(true)}${A.artistPage()}</div>
    <div class="frames frames--phones">${A.artistPage(true)}${Y.occasionEmpty()}</div>
    <div class="frames">${Y.occasion()}</div>
    <div class="frames">${O.cart()}</div>
    <div class="frames">${O.checkout()}</div>
    <div class="frames">${O.checkout(true)}</div>
    ${O.summaryStates()}
    <div class="frames frames--phones">${Y.emptyCart()}${Y.notFound()}</div>
    <div class="frames">${O.payment()}</div>
    <div class="frames frames--phones">${Y.error()}</div>
    <div class="frames frames--phones">${F.signPhone()}${F.signCode()}</div>
    <div class="frames frames--phones">${F.signName()}${F.signError()}</div>
    <div class="frames">${A.sell()}</div>
    <div class="frames frames--phones">${A.about()}${A.form()}</div>
    <div class="frames frames--phones">${A.form(true)}${E.planStep()}</div>
    <div class="frames frames--phones">${E.planStep(true)}</div>
    <div class="frames">${K.account(true)}</div>
    ${K.planConfirm()}
    <div class="frames frames--phones">${E.aboutEdit()}${E.workEdit()}</div>
    ${E.workRemove()}
    <div class="frames">${K.account(false)}</div>
    <div class="frames frames--phones">${E.buyerName()}</div>
    <h3 class="kit-group">مدیریت · Admin app (port 3001)</h3>
    <div class="frames">${M.overview()}</div>
    <div class="frames">${M.orders()}</div>
    ${M.ordersFeedback()}
    <div class="frames">${D.orderDetail()}</div>
    <div class="frames">${M.ordersEmpty()}</div>
    <div class="frames">${M.artists()}</div>
    <div class="frames">${D.artistDetail()}</div>
    <div class="frames">${M.works()}</div>
    <div class="frames">${T.users()}</div>
    <div class="frames">${P.userDetail()}</div>
    <div class="frames">${T.verifications()}</div>
    <div class="frames">${T.reports()}</div>
    <div class="frames">${T.messages()}</div>
    <div class="frames">${T.messages(true)}</div>
    <div class="frames">${T.occasions()}</div>
    <div class="frames">${P.team()}</div>
    <div class="frames">${P.log()}</div>`;
  window.DS.screens = () => U.section("screens", C.kit.screens, body);
})();
