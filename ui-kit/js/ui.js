/* Shared render helpers and small reusable components (string templates). */
(function () {
  const { icons: I, copy: C } = window.DS;
  const fa = new Intl.NumberFormat("fa-IR");

  const price = (n) => `${fa.format(n)} <small>${C.toman}</small>`;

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

  // src/components/VerifiedBadge: explain (product/artist pages) — icon and words; inline (cards) — the icon after the name.
  const badge = () => `<span class="badge">${I.verified}${C.badge}</span>`;
  const verifiedMark = () => `<span class="verified" role="img" aria-label="${C.badge}" title="${C.badge}">${I.verified}</span>`;

  const verse = (text, poet, mode = "quiet") => `
    <blockquote class="verse verse--${mode}">
      <q>${text}</q>
      <cite>${poet}</cite>
    </blockquote>`;

  const button = (label, variant = "primary", extra = "") =>
    `<button type="button" class="btn btn--${variant}" ${extra}>${label}</button>`;

  const lockup = () => `
    <span class="logo-lockup">
      <span class="wordmark">${C.name}</span>${I.seal(C.name)}
    </span>`;

  const productCard = (p) => `
    <a class="card" href="#screens">
      <div class="card__media">${p.img ? `<img src="img/${p.img}.webp" alt="" >` : I.image}</div>
      <div class="card__body">
        <span class="card__title">${p.title}</span>
        <span class="card__maker">${p.maker}${p.verified ? verifiedMark() : ""} · ${p.city}</span>
        <span class="card__price">${price(p.price)}</span>
      </div>
    </a>`;

  const search = (idSuffix) => `
    <form class="search" role="search" onsubmit="event.preventDefault()">
      <label class="visually-hidden" for="q-${idSuffix}">${C.hero.search}</label>
      <span class="search__icon" aria-hidden="true">${I.search}</span>
      <input class="search__input" id="q-${idSuffix}" type="search" placeholder="${C.hero.searchPlaceholder}">
      <button class="btn btn--primary search__go" type="submit">${C.hero.search}</button>
    </form>`;

  const chips = (items) =>
    `<div class="chips">${items.map((t) => `<button type="button" class="chip" aria-pressed="false">${t}</button>`).join("")}</div>`;

  // src/components/LinkChips: chips that navigate; the current one carries aria-current and a check icon (never colour
  // alone). compact: smaller chips, the label for screen readers only, so two groups share one row.
  const linkChips = (label, items, { current = -1, compact = false } = {}) => `
    <div role="group" aria-label="${label}" class="${compact ? "chip-group--compact" : "chip-group"}">${compact ? "" : `<span class="chip-group__label">${label}</span>`}
      <div class="chips">${items.map((t, i) => `<a class="chip ${compact ? "chip--compact" : ""}" href="#screens" ${i === current ? 'aria-current="true"' : ""}>${i === current ? I.check : ""}${t}</a>`).join("")}</div></div>`;

  // src/features/shop/ShopChips and FilterBar's chip row: occasions │ types of work, one compact row.
  const chipRow = ({ occasion = -1, type = -1 } = {}) => `
    <div class="chip-row">${linkChips(C.hero.occasionsLabel, C.hero.occasions, { current: occasion, compact: true })}<span class="chip-divider" aria-hidden="true"></span>${linkChips(C.hero.spacesLabel, C.hero.spaces, { current: type, compact: true })}</div>`;

  window.DS.ui = { price, section, badge, verifiedMark, verse, button, lockup, productCard, search, chips, linkChips, chipRow };
})();
