/* Landing pieces shared by /shop and /sell (owner's picks, 2026-12-27): hands hero, margin section, artist line,
   inline request box, the band that invites the other side. Each names the app component that builds it. */
(function () {
  const { icons: I, copy: C, ui: U } = window.DS;
  const L = C.landing;

  // src/components/LandingHero: verse and the page's one action on one side; a maker's hands, credited, on the other.
  const hero = (side, action, maker) => `
    <section class="lh ${side === "sell" ? "lh--sell" : ""}">
      <div class="lh__text">${side === "buy" ? U.verse(C.hero.buyerVerse, C.hero.buyerPoet, "hero") : U.verse(C.hero.artistVerse, C.hero.artistPoet, "hero")}${action}</div>
      <figure class="lh__photo"><img src="img/${maker.img}.webp" alt=""><figcaption><a href="#screens">${L.hands(maker.name, maker.craft, maker.city)}</a></figcaption></figure>
    </section>`;

  // src/components/Section: the title lives in the margin and stays while the section scrolls; "see more" at the end.
  const section = ([title, line], body, more) => `
    <section class="ms"><div class="ms__title"><h2>${title}</h2><p>${line}</p></div>
      <div class="ms__body">${body}${more ? `<a class="ms__more" href="#screens">${more}${I.arrow}</a>` : ""}</div></section>`;

  // src/components/ArtistLine: one sentence from the artist's story, given the space; who said it, quietly, under it.
  const artistLine = (m) => `
    <figure class="al"><blockquote>«${m.line}»</blockquote>
      <figcaption><img src="img/${m.img}.webp" alt=""><span><strong>${m.name}</strong><span>${m.craft}، ${m.city}</span></span></figcaption></figure>`;

  // src/features/wish/WishForm: one rounded line like the search with «بفرستید» inside. An artist's question needs the
  // mobile number, so its field comes first and the button is the indigo outline; a buyer's wish keeps the line first
  // and offers the number after it.
  const ask = (ph, question) => {
    const id = question ? "question" : "wish";
    const line = `<div class="search"><input class="search__input" placeholder="${ph}" aria-label="${ph}"><button class="btn ${question ? "btn--artist-outline" : "btn--outline"} search__go" type="submit">${L.send}</button></div>`;
    return `
    <form class="ask" onsubmit="event.preventDefault()">
      ${question ? `<div class="field"><label for="${id}-phone">${L.phone}</label><input class="input" id="${id}-phone" type="tel" dir="ltr" inputmode="tel"></div>${line}` : `${line}<button type="button" class="ask__more">+ ${L.addPhone}</button>`}
    </form>`;
  };

  // src/components/SideBand: each landing ends by inviting the other side, in that side's colour and drawing.
  const band = (side, [title, line, cta], art) => `
    <section class="sb sb--${side}">${art}<div><strong>${title}</strong><span>${line}</span></div>
      <a class="btn ${side === "artist" ? "btn--ghost-artist" : "btn--ghost"}" href="#screens">${cta}${I.arrow}</a></section>`;

  // src/components/OccasionTiles + OccasionArt: a drawing and a name per active occasion.
  const art = { yalda: '<path d="M60 30c-22 0-36 16-36 36s16 38 36 38 36-18 36-38-14-36-36-36z"/><path d="M52 30l8-12 8 12"/><g class="oa-fill"><circle cx="50" cy="60" r="3"/><circle cx="62" cy="56" r="3"/><circle cx="70" cy="68" r="3"/><circle cx="56" cy="74" r="3"/><circle cx="64" cy="84" r="3"/><circle cx="48" cy="82" r="3"/></g>', nowruz: '<path d="M26 92h68l-6 14H32z"/><path d="M34 92c-4-18 2-34 -6-52"/><path d="M44 92c4-18 -2-34 6-52"/><path d="M54 92c-4-18 2-34 -6-52"/><path d="M64 92c4-18 -2-34 6-52"/><path d="M74 92c-4-18 2-34 -6-52"/><path d="M84 92c4-18 -2-34 6-52"/><path class="oa-accent" d="M30 98h60"/>', gift: '<rect x="28" y="50" width="64" height="52" rx="2"/><path d="M24 50h72v-12H24zM60 38v64"/><path class="oa-accent" d="M60 38c-10-16-28-10-18 0M60 38c10-16 28-10 18 0"/>' };
  const occasionTiles = (items) => `<ul class="ot">${items.map(([slug, name]) => `<li><a href="#screens"><svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${art[slug]}</svg>${name}</a></li>`).join("")}</ul>`;

  // src/components/CategoryTiles: a cover photo, the type's name and how many works it holds.
  const typeTiles = (items) => `<ul class="tt">${items.map(([img, name, n]) => `<li><a href="#screens"><span><img src="img/${img}.webp" alt=""></span><strong>${name}</strong><small>${n}</small></a></li>`).join("")}</ul>`;

  window.DS.landing = { hero, section, artistLine, ask, band, occasionTiles, typeTiles };
})();
