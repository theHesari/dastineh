/* v2 rules sheet: header strip with the phone/desktop switch, the «قاعده‌ها» sheet, the four screens.
   The face, colour and button choices were made on 2026-12-27, so their switches are gone. */
(function () {
  const { copy: C, v2: P, v2rules: R, v2screens: S } = window.DS;
  const V = C.v2;
  const VIEW = "dastineh-v2-view";
  const read = (k, fallback) => { try { return localStorage.getItem(k) || fallback; } catch { return fallback; } };
  const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage blocked: the choice lasts for this visit */ } };

  // Segmented switch: buttons with aria-pressed; the current one filled ink (the same rule as a selected chip).
  const seg = (name, label, items, current) => `
    <div class="seg-group"><span class="t-small t-strong" id="seg-${name}">${label}</span>
      <div class="seg" role="group" aria-labelledby="seg-${name}" data-seg="${name}">
        ${items.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${v === current}">${t}</button>`).join("")}
      </div></div>`;

  const view = ((v) => (V.views.some(([x]) => x === v) ? v : "desktop"))(read(VIEW, "desktop"));
  const strip = `
    <header class="strip"><div class="wrap g">
      <div class="strip__text c7"><h1 class="t-title">${V.title}</h1><p class="t-body quiet">${V.changed}</p>
        <a class="b b--txt" href="index.html">${V.toKit}${window.DS.icons.arrow}</a></div>
      <div class="strip__ctrl c5">${seg("view", V.viewLabel, V.views, view)}</div>
    </div></header>`;

  const rules = `
    <section class="rules" aria-labelledby="rules-h">
      <div class="wrap"><h2 class="t-display rules__title" id="rules-h">قاعده‌ها</h2></div>
      ${R.colour()}${R.type()}${R.space()}${R.shape()}${R.components()}
    </section>`;

  const screens = `
    <section class="screens-wrap" aria-labelledby="screens-h">
      <div class="wrap"><h2 class="t-display rules__title" id="screens-h">صفحه‌ها</h2></div>
      <div class="screens ${view === "phone" ? "is-phone" : ""}">${S.shop()}${S.search()}${S.work()}${S.sell()}</div>
    </section>`;

  document.getElementById("v2").innerHTML = strip + rules + screens;

  const setView = (v) => { document.querySelector(".screens").classList.toggle("is-phone", v === "phone"); write(VIEW, v); P.railRefresh(); };
  document.querySelectorAll("[data-seg]").forEach((group) => group.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-v]");
    if (!b) return;
    group.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    setView(b.dataset.v);
  }));

  // Demo only: chips toggle in place (filters change results without motion, §7); links go nowhere.
  document.addEventListener("click", (e) => {
    const chip = e.target.closest(".scr .chip");
    if (chip) {
      const on = chip.getAttribute("aria-pressed") !== "true";
      chip.setAttribute("aria-pressed", String(on));
      chip.querySelector("svg")?.remove();
      if (on) chip.insertAdjacentHTML("afterbegin", P.ic.tick);
    }
    if (e.target.closest('a[href="#"]')) e.preventDefault();
  });
})();
