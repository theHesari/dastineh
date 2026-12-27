/* «قاعده‌ها» sheet, part 1: colour roles (§1), the six sizes (§2), the spacing scale (§3), shape (§5). */
(function () {
  const { copy: C, data: D, v2: P } = window.DS;
  const R = C.v2.rules;
  const hex = Object.fromEntries(D.swatches.map((s) => [s.token, s.hex]));
  const fa = (n) => P.fa.format(n);

  const rule = (text) => `<p class="rule c9">${text}</p>`;

  // The buyer row is live (swatch = colour │ hover │ tint); every text or control colour shows its contrast on white.
  const L = () => window.DS.v2live;
  const SURFACE = ["paper", "cream", "sand", "clay"]; // clay is a drawing fill, never text: no contrast shown
  const codeCell = (tok) => tok === "seal"
    ? `${L().live("toneCode", "bdi", 'dir="ltr" class="code"')}${L().live("toneContrast", "span", 'class="t-caption quiet"')}`
    : `<bdi dir="ltr" class="code">${tok} ${hex[tok]}</bdi>${SURFACE.includes(tok) ? "" : `<span class="t-caption quiet">با سفید ${L().r(hex[tok])}</span>`}`;

  const colour = () => P.section(R.colour, `
    <div class="c9 rtable" role="table">
      <div class="rrow rrow--head" role="row">${R.roleHead.map((h) => `<span role="columnheader">${h}</span>`).join("")}</div>
      ${R.roles.map(([tok, role, use, never]) => `
      <div class="rrow" role="row">
        <span role="cell"><span class="sw ${tok === "seal" ? "sw--buy" : ""}" style="background:var(--${tok})"></span></span>
        <span role="cell" class="t-strong">${role}</span>
        <span role="cell" class="rcode">${codeCell(tok)}</span>
        <span role="cell">${use}</span>
        <span role="cell" class="quiet">${never}</span>
      </div>`).join("")}
    </div>${rule(R.colourRule)}<p class="rule c9">${L().live("toneNote")}</p>`, { cls: "rules-ms" });

  const type = () => P.section(R.type, `
    <div class="c9 tspec">${R.typeNames.map(([cls, name, spec]) => `
      <div class="tspec__row">
        <span class="tspec__meta"><span class="t-strong">${name}</span><bdi class="quiet">${spec}</bdi></span>
        <span class="t-${cls}">${cls === "caption" ? `${D.products[0].maker} · ${D.products[0].city}` : cls === "small" ? D.products[0].title : cls === "body" ? C.screen.work.description : cls === "lead" ? C.hero.buyerVerse : cls === "title" ? C.landing.buy.fresh[0] : C.brandLine}</span>
      </div>`).join("")}
    </div>${rule(R.typeRule)}`, { cls: "rules-ms" });

  const space = () => P.section(R.space, `
    <div class="c9 spec-space">${[4, 8, 16, 24, 32, 64, 96].map((n, i) => `
      <div class="spec-space__row"><bdi class="t-small t-strong num">${fa(n)}</bdi><span class="bar" style="width:${n}px"></span><span class="t-caption quiet">${R.spaceUse[i]}</span></div>`).join("")}
      <div class="grid-demo" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<span>${fa(i + 1)}</span>`).join("")}</div>
    </div>${rule(R.spaceRule)}`, { cls: "rules-ms" });

  const shape = () => P.section(R.shape, `
    <div class="c9 shapes">
      ${R.shapes.map(([label, v], i) => `<figure class="shape"><span class="shape__demo shape__demo--${i}"></span><figcaption><span class="t-small t-strong">${label}</span><span class="t-caption quiet">${v}</span></figcaption></figure>`).join("")}
    </div>${rule(R.shapeRule)}`, { cls: "rules-ms" });

  window.DS.v2rules = { colour, type, space, shape, rule };
})();
