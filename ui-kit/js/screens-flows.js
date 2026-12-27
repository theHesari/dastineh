/* Search (/search) and sign-in (/sign-in). Results are the rules sheet's own search screen; the no-results page and
   the sign-in steps are built from the same parts: breadcrumb, pill search, chips, the centred empty state, fields. */
(function () {
  const { icons: I, copy: C, ui: U, shell: X, v2: P, v2screens: V2 } = window.DS;
  const F = C.flows, Q = F.search, A = F.auth, V = C.v2;

  const search = () => V2.search("desktop");

  // Nothing found for the query: breadcrumb, title, the query kept in the pill, the chips, then the centred empty
  // state with the occasions as suggestion chips. Accent moment: the logo only (the search button is secondary here).
  const searchEmpty = () => X.frame(F.labels.searchEmpty, `
    ${X.header("buyer", { signedIn: false })}
    <div class="wrap srp">${P.crumbs([V.home, Q.title])}
      <div class="srp__head g"><h1 class="c12">${Q.title}</h1><div class="c6">${P.search("srp-empty", { value: C.empty.term, primary: false })}</div></div>
      <div class="srp__filters">${P.chipRow()}</div>
      <div class="empty-state"><p class="t-body">${C.empty.text(C.empty.term)}</p>${U.linkChips(C.hero.occasionsLabel, C.hero.occasions)}</div>
    </div>`, "phone");

  // SignInFlow: start-aligned on 7 columns; one primary per step (the buyer accent); the code steps end with two
  // underlined text buttons.
  const field = (id, label, input, error) => `<div class="field ${error ? "is-error" : ""}"><label for="${id}">${label}</label>${input}${error ? `<span class="field__note" role="alert">${I.error}${error}</span>` : ""}</div>`;
  const links = `<div class="signin__links">${U.button(A.resend, "text")}${U.button(A.changePhone, "text")}</div>`;
  const phoneNo = "۰۹۱۲۱۲۳۴۵۶۷";
  const step = (label, body) => X.frame(label, `
    ${X.header("none", { signedIn: false })}
    <div class="wrap page"><div class="g"><form class="signin c7" onsubmit="event.preventDefault()"><h1>${A.title}</h1>${body}</form></div></div>`, "phone");
  const codeStep = (id, error) => `
    <p class="t-body quiet">${A.codePrompt} <bdi dir="ltr">${phoneNo}</bdi></p>
    <div class="alert alert--warning" role="status">${I.warn}<div><strong>${A.devCode("۴۸۲۱۵")}</strong></div></div>
    ${field(id, A.code, `<input id="${id}" inputmode="numeric" maxlength="5" ${error ? 'value="۴۸۲۵۱" aria-invalid="true"' : ""}>`, error)}
    ${U.button(A.confirm)}${links}`;

  const signPhone = () => step(F.labels.signPhone, `${field("si-phone", A.phone, `<input id="si-phone" type="tel" placeholder="${A.phonePlaceholder}">`)}${U.button(A.sendCode)}`);
  const signCode = () => step(F.labels.signCode, codeStep("si-code"));
  const signName = () => step(F.labels.signName, `<p class="t-body quiet" role="status">${A.welcome}</p>
    ${field("si-name", A.name, '<input id="si-name" autocomplete="name" value="لیلا">')}${U.button(A.createAccount)}${links}`);
  const signError = () => step(F.labels.signError, codeStep("si-code-e", A.errors.wrong));

  window.DS.screensFlows = { search, searchEmpty, signPhone, signCode, signName, signError };
})();
