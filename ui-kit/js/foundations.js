/* Foundations sections: logo, color, contrast, type, space. */
(function () {
  const { icons: I, copy: C, data: D, ui: U } = window.DS;
  const K = C.kit;
  const css = (t) => `var(--${t})`;
  const fa = (n) => Number(n).toLocaleString("fa-IR", { minimumFractionDigits: 1 });

  const logo = () => U.section("logo", K.logo, `
    <div class="grid-auto">
      <div class="specimen logo-tile"><span class="wordmark wordmark--lg">${C.name}</span>${I.stroke}<span class="kit-label">${K.onLight}</span></div>
      <div class="specimen ink logo-tile on-dark"><span class="logo-lockup"><span class="wordmark">${C.name}</span>${I.seal(C.name)}</span><span class="kit-label" style="color:var(--paper)">${K.onDark}</span></div>
      <div class="specimen cream logo-tile">${I.seal(C.name)}<span class="kit-code">seal · app icon · favicon</span></div>
      <div class="specimen seal logo-tile on-dark">${I.seal(C.name)}<span class="kit-code" style="color:var(--paper)">seal reversed</span></div>
    </div>
    <div class="sizes">
      <figure><span style="width:16px;display:block">${I.seal(C.name)}</span><figcaption class="kit-code">16px</figcaption></figure>
      <figure><span style="width:24px;display:block">${I.seal(C.name)}</span><figcaption class="kit-code">24px</figcaption></figure>
      <figure><span class="wordmark" style="font-size:1.4rem">${C.name}</span><figcaption>${K.sizes} · <span class="kit-code">80px</span></figcaption></figure>
    </div>`);

  const swatch = (s) => `
    <div class="swatch${s.warn ? " swatch--warn" : ""}">
      <div class="swatch__chip" style="background:${s.hex};color:${css(s.text)}">${s.fa}</div>
      <div class="swatch__info"><b class="kit-code">--${s.token}</b><span class="kit-code">${s.hex}</span><span>${s.role}</span></div>
    </div>`;

  const color = () => U.section("color", K.color, `<div class="grid-auto">${D.swatches.map(swatch).join("")}</div>`);

  const verdictIcon = { ok: I.check, limited: I.warn, no: I.no };
  const pairRow = (p) => `
    <tr>
      <td><span class="pair" style="background:${css(p.bg)};color:${css(p.fg)};${p.bg === "paper" ? "box-shadow:inset 0 0 0 1px var(--dust)" : ""}">${K.textSample}</span></td>
      <td class="kit-code">${p.fg} / ${p.bg}</td>
      <td class="num">${fa(p.ratio)}:۱</td>
      <td><span class="verdict verdict--${p.use}">${verdictIcon[p.use]}${D.verdicts[p.use]}</span></td>
    </tr>`;

  const contrast = () => U.section("contrast", K.contrast, `
    <div class="table-scroll"><table>
      <thead><tr>${K.contrastHead.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
      <tbody>${D.pairs.map(pairRow).join("")}</tbody>
    </table></div>`);

  const type = () => U.section("type", K.type, `
    <div>${D.typeScale.map((t) => `
      <div class="type-row"><span class="${t.cls}">${t.sample}</span><span class="meta">${t.name} · ${t.spec}</span></div>`).join("")}
    </div>`);

  const space = () => U.section("space", K.space, `
    <div class="stack">${D.space.map((v) => `
      <div class="space-row"><span class="kit-code">${v}px</span><span class="space-bar" style="width:${v * 3}px;max-width:100%"></span></div>`).join("")}
    </div>
    <div class="row">${D.radii.map((r) => `
      <div class="radius-demo" style="border-radius:${r.v}px"><span>${r.label} · <span class="kit-code">${r.v}px</span></span></div>`).join("")}
    </div>`);

  window.DS.foundations = () => [logo(), color(), contrast(), type(), space()].join("");
})();
