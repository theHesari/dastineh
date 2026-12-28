/* «قاعده‌ها» sheet, part 2: every §6 component in its states, each with a one-line rule. */
(function () {
  const { copy: C, data: D, icons: I, v2: P } = window.DS;
  const R = C.v2.rules, K = R.parts, ST = K.states;

  // One specimen: name, the rule in one line, then the states (each with its own small label).
  const spec = ([name, ruleText], body, cls = "") => `
    <div class="spec c9 ${cls}"><div class="spec__head"><h3 class="t-body t-strong">${name}</h3><p class="t-caption quiet">${ruleText}</p></div>${body}</div>`;
  const state = (label, body) => `<div class="state"><span class="t-caption quiet">${label}</span>${body}</div>`;

  const headers = () => spec(K.header, `
    <div class="state-list">
      ${state(K.side[0], `<div class="scr spec-frame"><div class="scr-in">${P.header("buy", { current: 0, cart: 2 })}</div></div>`)}
      ${state(K.side[1], `<div class="scr scr--sell spec-frame"><div class="scr-in">${P.header("sell", { current: 1 })}</div></div>`)}
    </div>`);

  const crumbs = () => spec(K.crumbs, P.crumbs([C.v2.home, C.hero.spaces[2], D.products[0].title]));

  const btnRow = (kind, label, side) => `
    <div class="states ${side === "sell" ? "scr--sell" : ""}">
      ${state(ST[0], P.btn(label, kind))}${state(ST[1], P.btn(label, kind, { cls: "is-hover" }))}
      ${state(ST[2], P.btn(label, kind, { cls: "is-focus" }))}${state(ST[3], P.btn(label, kind, { attrs: "disabled" }))}
    </div>`;
  // The rule line and the contrast follow the live colour and style (v2-live.js); each row names its button.
  const LV = window.DS.v2live;
  const rows = [["pri", C.buttons.addToCart, "buy"], ["pri", C.hero.startSelling, "sell"], ["sec", C.landing.more], ["txt", C.landing.fullStory]];
  const buttons = () => `
    <div class="spec c9"><div class="spec__head"><h3 class="t-body t-strong">${K.buttons[0]}</h3>
      ${LV.live("btnRule", "p", 'class="t-caption quiet"')}${LV.live("btnContrast", "p", 'class="t-caption quiet"')}</div>
    <div class="state-list">${rows.map(([kind, label, side], i) => `
      <div class="btn-row"><span class="t-small t-strong">${K.btnRows[i]}</span>${btnRow(kind, label, side)}</div>`).join("")}
    </div></div>`;

  const fieldBox = (cls, note, icon = "") => `
    <div class="field ${cls}"><label for="f-${cls || "n"}">${C.flows.auth.phone}</label>
      <input id="f-${cls || "n"}" type="tel" dir="ltr" value="${cls === "is-error" ? "۰۹۱۲" : ""}" placeholder="${C.flows.auth.phonePlaceholder}">
      <span class="field__note">${icon}${note}</span></div>`;
  const field = () => spec(K.field, `
    <div class="states states--3">
      ${state(K.fieldStates[0], fieldBox("", K.helper))}
      ${state(K.fieldStates[1], fieldBox("is-focus", K.helper))}
      ${state(K.fieldStates[2], fieldBox("is-error", K.errorMsg, I.error))}
    </div>`);

  const search = () => spec(K.search, `
    <div class="state-list">${state(ST[0], P.search("spec1"))}${state(ST[2], P.search("spec2", { cls: "is-focus", value: "کاسه‌ی سفالی" }))}</div>`);

  const chips = () => spec(K.chips, `
    <div class="states">
      ${state(ST[0], P.chip(C.hero.occasions[0]))}${state(ST[1], P.chip(C.hero.occasions[1], false, "is-hover"))}
      ${state(K.selected, P.chip(C.hero.spaces[2], true))}
    </div>`);

  const cards = () => spec(K.cards, `
    <div class="cards">
      ${state(K.cardStates[0], P.card(D.products[2]))}
      ${state(K.cardStates[1], P.card(D.products[0]))}
      ${state(K.cardStates[2], P.card(C.v2.extra[2]))}
    </div>`);

  // The scrolling row (js/v2-row.js): the same component the screens use, in a 9-column frame (3.5 cards).
  const rail = () => spec(K.rail, `<div class="scr spec-frame"><div class="scr-in">${P.rowSection(C.landing.buy.fresh, D.products.slice(0, 7).map((p) => P.card(p)).join(""), { more: C.landing.more })}</div></div>`);

  const pills = () => spec(K.pills, `<div class="states">${K.pillText.map(([tone, t]) => P.pill(tone, t)).join("")}</div>`);

  const band = () => spec(K.band, `<div class="scr spec-frame"><div class="scr-in">${P.band(C.landing.buy.band)}</div></div>`);

  const all = () => P.section(R.partsHead, [headers, crumbs, buttons, field, search, chips, cards, rail, pills, band].map((f) => f()).join(""), { cls: "rules-ms" });

  window.DS.v2rules.components = all;
})();
