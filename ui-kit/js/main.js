/* Boot: render the kit header, navigation and every section into #kit. */
(function () {
  const { copy: C, ui: U } = window.DS;
  const K = C.kit;

  const nav = Object.entries(K.nav)
    .map(([id, label]) => `<a href="#${id}">${label}</a>`)
    .join("");

  const top = `
    <header class="kit-top">
      <div class="wrap">
        <div class="stack" style="gap:var(--s-1)">
          ${U.lockup()}
          <span class="kit-meta">${K.title} · ${K.meta}</span>
        </div>
        <nav class="kit-nav" aria-label="${K.title}">${nav}</nav>
      </div>
    </header>`;

  document.getElementById("kit").innerHTML =
    top + `<main>${window.DS.proposals()}${window.DS.foundations()}${window.DS.components()}${window.DS.states()}${window.DS.screens()}</main>`;

  // Chips toggle their pressed state so the selected style can be tried.
  document.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (chip) chip.setAttribute("aria-pressed", chip.getAttribute("aria-pressed") === "true" ? "false" : "true");
  });
})();
