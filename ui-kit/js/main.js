/* Boot: the kit header with the link to the rules sheet, then the owner's open options (js/options.js), then the rules (the same sections as v2.html, from
   js/v2-rules*.js), the foundations, components, states and every screen, into #kit. */
(function () {
  const { copy: C, ui: U, icons: I, v2rules: R } = window.DS;
  const K = C.kit;

  const nav = [["options", C.options.nav], ...Object.entries(K.nav)].map(([id, label]) => `<a href="#${id}">${label}</a>`).join("");

  const top = `
    <header class="kit-top">
      <div class="wrap">
        <div class="kit-top__id">${U.lockup()}<span class="kit-meta">${K.title} · ${K.meta}</span></div>
        <nav class="kit-nav" aria-label="${K.title}">${nav}</nav>
      </div>
    </header>
    <div class="kit-rules"><div class="wrap"><p>${K.rulesNote}</p><a class="b b--txt" href="v2.html">${K.rulesLink}${I.arrow}</a></div></div>`;

  const rules = `
    <section class="rules" id="rules" aria-labelledby="rules-h">
      <div class="wrap"><h2 class="t-display rules__title" id="rules-h">${K.nav.rules}</h2></div>
      ${R.colour()}${R.type()}${R.space()}${R.shape()}${R.components()}
    </section>`;

  document.getElementById("kit").innerHTML =
    top + `<main>${window.DS.options()}${rules}${window.DS.foundations()}${window.DS.components()}${window.DS.states()}${window.DS.screens()}</main>`;

  // Chips toggle their pressed state so the selected style can be tried; demo links go nowhere.
  document.addEventListener("click", (e) => {
    const chip = e.target.closest("button.chip");
    if (chip) chip.setAttribute("aria-pressed", chip.getAttribute("aria-pressed") === "true" ? "false" : "true");
    if (e.target.closest('a[href="#"]')) e.preventDefault();
  });
})();
