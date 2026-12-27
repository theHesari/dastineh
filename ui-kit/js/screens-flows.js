/* Search (/search) and sign-in (/sign-in), built like the app: src/features/search/SearchView with FilterBar,
   ResultsGrid, Pager and EmptyState; src/features/auth/SignInFlow, one step per frame. */
(function () {
  const { icons: I, copy: C, data: D, ui: U, shell: X } = window.DS;
  const F = C.flows, Q = F.search, A = F.auth;

  // src/components/FilterBar: the chip row (selected chip with a check), then price «از / تا» and a ghost apply.
  const filterBar = (id, current) => `
    <div class="filter-bar">${U.chipRow(current)}
      <form class="filter-price" onsubmit="event.preventDefault()"><span class="filter-price__label">${Q.price}</span>
        <label class="visually-hidden" for="${id}-min">${Q.price} ${Q.priceMin}</label><input class="filter-price__input" id="${id}-min" inputmode="numeric" placeholder="${Q.priceMin}">
        <label class="visually-hidden" for="${id}-max">${Q.price} ${Q.priceMax}</label><input class="filter-price__input" id="${id}-max" inputmode="numeric" placeholder="${Q.priceMax}">
        <button type="submit" class="btn btn--ghost">${Q.apply}${I.arrow}</button></form></div>`;
  const searchBox = (id, q = "") => `<div class="search-page__box">${U.search(id).replace('type="search"', `type="search" value="${q}"`)}</div>`;

  // Page 2 of 3 for «ظرف و آشپزخانه»: the count, the grid (nine of the page's 24 shown here), both pager links.
  const search = () => X.frame(F.labels.search, `
    ${X.header("buyer", { signedIn: false })}
    <div class="page-pad page-center"><h1>${Q.title}</h1>
      ${searchBox("search-d")}${filterBar("f-d", { type: 2 })}
      <div class="search-results"><p class="caption" aria-live="polite">${Q.results(54)}</p>
        <div class="strip__grid">${D.products.slice(0, 9).map(U.productCard).join("")}</div>
        <nav class="pager" aria-label="${Q.title}"><a class="btn btn--ghost" href="#screens">${Q.prev}</a><a class="btn btn--ghost" href="#screens">${Q.next}${I.arrow}</a></nav>
      </div>
    </div>`);

  // Nothing found for the query: EmptyState on sand with the occasions as suggestion chips (LinkChips, label shown).
  const searchEmpty = () => X.frame(F.labels.searchEmpty, `
    ${X.header("buyer", { phone: true, signedIn: false })}
    <div class="page-pad page-center"><h1>${Q.title}</h1>
      ${searchBox("search-p", C.empty.term)}${filterBar("f-p")}
      <div class="empty-state on-sand"><p>${C.empty.text(C.empty.term)}</p>${U.linkChips(C.hero.occasionsLabel, C.hero.occasions)}</div>
    </div>`, "phone");

  // SignInFlow: one primary per step (seal on the buyer path); the code steps end with two underlined text links.
  const field = (id, label, input, error) => `<div class="field ${error ? "has-error" : ""}"><label for="${id}">${label}</label>${input}${error ? `<span class="error-msg" role="alert">${I.error}${error}</span>` : ""}</div>`;
  const links = `<div class="signin__links"><button type="button" class="signin__link">${A.resend}</button><button type="button" class="signin__link">${A.changePhone}</button></div>`;
  const phoneNo = "۰۹۱۲۱۲۳۴۵۶۷";
  const step = (label, body) => X.frame(label, `
    ${X.header("none", { phone: true, signedIn: false })}
    <div class="page-pad page-center"><h1>${A.title}</h1><form class="signin" onsubmit="event.preventDefault()">${body}</form></div>`, "phone");
  const codeStep = (id, error) => `
    <p class="signin__sent">${A.codePrompt} <bdi dir="ltr">${phoneNo}</bdi></p>
    <div class="alert alert--warning" role="status">${I.warn}<div><strong>${A.devCode("۴۸۲۱۵")}</strong></div></div>
    ${field(id, A.code, `<input class="input" id="${id}" inputmode="numeric" maxlength="5" ${error ? 'value="۴۸۲۵۱" aria-invalid="true"' : ""}>`, error)}
    ${U.button(A.confirm)}${links}`;

  const signPhone = () => step(F.labels.signPhone, `${field("si-phone", A.phone, `<input class="input" id="si-phone" type="tel" placeholder="${A.phonePlaceholder}">`)}${U.button(A.sendCode)}`);
  const signCode = () => step(F.labels.signCode, codeStep("si-code"));
  const signName = () => step(F.labels.signName, `<p class="signin__sent" role="status">${A.welcome}</p>
    ${field("si-name", A.name, `<input class="input" id="si-name" autocomplete="name" value="لیلا">`)}${U.button(A.createAccount)}${links}`);
  const signError = () => step(F.labels.signError, codeStep("si-code-e", A.errors.wrong));

  window.DS.screensFlows = { search, searchEmpty, signPhone, signCode, signName, signError };
})();
