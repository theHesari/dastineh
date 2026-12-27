/* /search (owner, 2026-12-27): search box, filter chips and price, «پاک کردن فیلترها» once any filter is on,
   then the product list with «کارهای بیشتر». Built by SearchView, FilterBar, ProductList. */
(function () {
  const { icons: I, copy: C, data: D, ui: U, shell: X } = window.DS;
  const H = C.hero, F = C.landing.search;
  const chip = (t, on) => `<a class="chip" href="#screens" ${on ? 'aria-current="true"' : ""}>${on ? I.check : ""}${t}</a>`;

  // src/components/FilterBar: chips toggle; price applies with the ghost button; clear removes every filter, keeps the text.
  const filterBar = () => `
    <div class="fbar">
      <div class="chip-row">${H.occasions.map((t, i) => chip(t, i === 0)).join("")}<span class="chip-divider" aria-hidden="true"></span>${H.spaces.map((t, i) => chip(t, i === 2)).join("")}</div>
      <form class="fbar__price" onsubmit="event.preventDefault()"><span class="caption">${F.price}</span>
        <input class="input" placeholder="${F.min}" aria-label="${F.price} ${F.min}"><input class="input" placeholder="${F.max}" aria-label="${F.price} ${F.max}">
        <button class="btn btn--ghost" type="submit">${F.apply}${I.arrow}</button>
        <button class="btn btn--text fbar__clear" type="button">${I.no}${F.clear}</button></form>
    </div>`;

  const search = () => X.frame("جست‌وجو · /search?occasion=yalda&category=kitchen · دسکتاپ", `
    ${X.header("buyer")}
    <div class="page-pad page-center"><h1>${F.title}</h1>${U.search("srch")}${filterBar()}
      <p class="caption">${F.results}</p>${U.productList(D.products.slice(0, 8))}</div>`);

  window.DS.screensSearch = { search, filterBar };
})();
