/* Shared render helpers for the kit. Every product component comes from the v2 parts (js/v2-parts.js), so the kit
   and the rules sheet draw the same header, buttons, chips, cards and sections; this file only adapts the kit's calls. */
(function () {
  const { icons: I, copy: C, v2: P } = window.DS;

  const price = (n) => P.price(n);

  const sectionHead = ([fa_, en, lead]) => `
    <header class="kit-head">
      <span class="en">${en}</span>
      <h2>${fa_}</h2>
      ${lead ? `<p>${lead}</p>` : ""}
    </header>`;

  const section = (id, head, body) => `
    <section class="kit-section" id="${id}" aria-labelledby="${id}-h">
      <div class="wrap">${sectionHead(head).replace("<h2>", `<h2 id="${id}-h">`)}${body}</div>
    </section>`;

  // src/components/VerifiedBadge: explain (product/artist pages) — icon and words in ink; inline (cards) — the icon after the name.
  const badge = () => `<p class="pp__badge">${I.verified}<span>${C.badge}</span></p>`;
  const verifiedMark = () => P.vmark();

  const verse = (text, poet, mode = "quiet") => `
    <blockquote class="verse verse--${mode}">
      <q>${text}</q>
      <cite>${poet}</cite>
    </blockquote>`;

  // §6 buttons. The kit's old variant names map onto the three kinds; the side's colour comes from the screen.
  const KIND = { primary: "pri", artist: "pri", outline: "sec", "artist-outline": "sec", text: "txt", ghost: "txt", "ghost-artist": "txt" };
  const button = (label, variant = "primary", extra = "") => {
    const [v, ...rest] = variant.split(" ");
    const cls = rest.map((c) => (c === "btn--block" ? "b--full" : c)).join(" ");
    return `<button type="button" class="b b--${KIND[v] || "pri"} ${cls}" ${extra}>${label}</button>`;
  };

  const lockup = () => `
    <span class="logo-lockup">
      <span class="wordmark">${C.name}</span>${I.seal(C.name)}
    </span>`;

  const productCard = (p, cls = "") => P.card(p, cls);
  const search = (idSuffix, opts) => P.search(idSuffix, opts);
  const chips = (items) => `<div class="chips">${items.map((t) => P.chip(t)).join("")}</div>`;

  // src/components/LinkChips: chips that navigate; the current one ink-filled with a tick (never colour alone).
  const linkChips = (label, items, { current = -1 } = {}) => `
    <div class="chip-group" role="group" aria-label="${label}"><span class="t-caption quiet">${label}</span>
      <div class="chips">${items.map((t, i) => `<a class="chip" href="#screens" ${i === current ? 'aria-current="true"' : ""}>${i === current ? P.ic.tick : ""}${t}</a>`).join("")}</div></div>`;

  const chipRow = (current) => P.chipRow(current);

  window.DS.ui = { price, section, badge, verifiedMark, verse, button, lockup, productCard, search, chips, linkChips, chipRow };
})();
