/* v2 demo: header strip with the face, colour, button and phone/desktop switches, the «قاعده‌ها» sheet, the four screens. */
(function () {
  const { copy: C, v2: P, v2rules: R, v2screens: S, v2live: LV } = window.DS;
  const V = C.v2;
  const root = document.documentElement;
  // The owner picked Vazirmatn ExtraBold: a new key so an older trial choice does not override it.
  const KEY = "dastineh-v2-face-picked", VIEW = "dastineh-v2-view", TONE = "dastineh-v2-tone", BTN = "dastineh-v2-btn";
  const read = (k, fallback) => { try { return localStorage.getItem(k) || fallback; } catch { return fallback; } };
  const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage blocked: the choice lasts for this visit */ } };

  // Segmented switch: buttons with aria-pressed; the current one filled ink (the same rule as a selected chip).
  const seg = (name, label, items, current) => `
    <div class="seg-group"><span class="t-small t-strong" id="seg-${name}">${label}</span>
      <div class="seg" role="group" aria-labelledby="seg-${name}" data-seg="${name}">
        ${items.map(([v, t, en]) => `<button type="button" data-v="${v}" aria-pressed="${v === current}" ${en ? `title="${en}" class="seg__face seg__face--${v}"` : ""}>${name === "tone" ? `<span class="seg__sw" style="background:${LV.TONES[v].hex}" aria-hidden="true"></span>` : ""}${t}</button>`).join("")}
      </div></div>`;

  const pick = (k, list, fallback) => { const v = read(k, fallback); return list.some(([x]) => x === v) ? v : fallback; };
  const face = pick(KEY, V.faces, "vazir"), view = pick(VIEW, V.views, "desktop");
  const tone = pick(TONE, V.tones, "turq"), btn = pick(BTN, V.btns, "sharp");
  root.dataset.tone = tone; root.dataset.btn = btn; // before rendering, so the live captions start right
  const strip = `
    <header class="strip"><div class="wrap g">
      <div class="strip__text c7"><h1 class="t-title">${V.title}</h1><p class="t-body quiet">${V.changed}</p></div>
      <div class="strip__ctrl c5">${seg("face", V.faceLabel, V.faces, face)}${seg("tone", V.toneLabel, V.tones, tone)}${seg("btn", V.btnLabel, V.btns, btn)}${seg("view", V.viewLabel, V.views, view)}</div>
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

  const setFace = (v) => { root.dataset.face = v; write(KEY, v); };
  const setView = (v) => { document.querySelector(".screens").classList.toggle("is-phone", v === "phone"); write(VIEW, v); };
  const setTone = (v) => { root.dataset.tone = v; write(TONE, v); LV.refresh(); };
  const setBtn = (v) => { root.dataset.btn = v; write(BTN, v); LV.refresh(); };
  const setters = { face: setFace, view: setView, tone: setTone, btn: setBtn };
  setFace(face);

  document.querySelectorAll("[data-seg]").forEach((group) => group.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-v]");
    if (!b) return;
    group.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    setters[group.dataset.seg](b.dataset.v);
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
  window.DS.v2demo = setters;
})();
