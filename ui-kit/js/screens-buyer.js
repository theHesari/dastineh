/* Buyer screens, built like the app: chooser (/), /shop first screen and strip, product page (/works/[id]). */
(function () {
  const { icons: I, copy: C, data: D, ui: U, shell: X } = window.DS;
  const H = C.hero, S = C.screen;

  // src/components/DoorArt: one line drawing per door (approved 2026-12-26).
  const art = (body) => `<svg class="door-art" viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const buyerArt = art('<path d="M50 26h20M53 26v9c0 5-15 11-15 33 0 19 10 32 22 32s22-13 22-32c0-22-15-28-15-33v-9" /> <path d="M41 62c12 5 26 5 38 0M40 76c13 5 27 5 40 0" /> <path d="M42 106h36" /> <path class="da-seal" d="M80 40l8 8" /> <rect class="da-seal" x="84" y="46" width="12" height="12" rx="1.5" />');
  const artistArt = art('<path d="M45 46c-4 24 2 44 15 44s19-20 15-44" /> <ellipse cx="60" cy="46" rx="15" ry="4" /> <ellipse cx="60" cy="92" rx="34" ry="7" /> <path d="M26 92v12c0 4 15 7 34 7s34-3 34-7V92" /> <path class="da-indigo" d="M14 84c-3 5-3 11 0 16M106 84c3 5 3 11 0 16" />');
  // src/components/ChooserDoors: two equal doors, each a drawing, a verse and a ghost button; no search, no steps.
  const chooser = () => X.frame(S.labels.chooser, `
    ${X.header("none")}
    <div class="doors">
      <div class="doors__half"><div class="doors__inner">${buyerArt}${U.verse(H.buyerVerse, H.buyerPoet, "hero")}<a class="btn btn--ghost" href="#screens">${S.doors.buyer}${I.arrow}</a></div></div>
      <div class="doors__half doors__half--artist"><div class="doors__inner">${artistArt}${U.verse(H.artistVerse, H.artistPoet, "hero")}<a class="btn btn--ghost-artist" href="#screens">${S.doors.artist}${I.arrow}</a></div></div>
    </div>`);

  // /shop (owner's picks, 2026-12-27): hands hero; sections with the title in the margin and "see more"; the artist
  // line; the inline request box; the band inviting makers. Built by LandingHero, Section, ArtistLine, WishForm, SideBand.
  const shop = (phone) => {
    const G = window.DS.landing, L = C.landing, M = D.makers;
    return X.frame(phone ? S.labels.shopPhone : S.labels.shop, `
    ${X.header("buyer", { phone, signedIn: false })}
    ${G.hero("buy", `${U.search(phone ? "shop-p" : "shop-d")}${U.chipRow()}`, M.narges)}
    ${G.section(L.buy.fresh, `<div class="strip__grid">${D.products.slice(0, phone ? 4 : 6).map(U.productCard).join("")}</div>`, L.more)}
    ${G.section(L.buy.occasions, G.occasionTiles([["yalda", H.occasions[0]], ["nowruz", H.occasions[1]], ["gift", H.occasions[2]]]))}
    ${G.section(L.buy.types, G.typeTiles([["candle-holder", H.spaces[0], "۱۱ کار"], ["jewel-earrings-green", H.spaces[1], "۴ کار"], ["wood-bowls", H.spaces[2], "۶ کار"]]), L.more)}
    ${G.section(L.buy.artist, G.artistLine(M.maryam), L.fullStory)}
    ${G.section(L.buy.wish, G.ask(L.buy.wishPh, false))}
    ${G.band("artist", L.buy.band, artistArt)}`, phone ? "phone" : "desktop");
  };

  // src/components/WorkDetail: photo | details, both sticky on wide screens; one primary (add to basket).
  // report: src/features/report/ReportListing opened — three reasons as radios, «فرستادن گزارش» as a text button.
  const reportListing = (open) => {
    const R = C.flows.report;
    return `<details class="report" ${open ? "open" : ""}><summary>${R.link}</summary>
      <form class="report__form" onsubmit="event.preventDefault()"><fieldset><legend>${R.legend}</legend>
        ${R.reasons.map((r, i) => `<label class="report__reason"><input type="radio" name="kit-reason-${open ? "o" : "c"}" ${open && i === 0 ? "checked" : ""}> ${r}</label>`).join("")}</fieldset>
        <button type="submit" class="btn btn--text">${R.send}</button></form></details>`;
  };
  const work = (report = false) => {
    const p = D.products[0];
    return X.frame(report ? C.flows.labels.workReport : S.labels.work, `
      ${X.header("buyer", { cartCount: 2, phone: report })}
      <div class="page-pad"><article class="work">
        <div class="work__media"><img src="img/${p.img}.webp" alt=""></div>
        <div class="work__info">
          <div class="work__head">
            <a class="byline" href="#screens">${p.maker}</a>
            <h1>${p.title}</h1>
            <p class="work__price">${U.price(p.price)}</p>
            ${U.badge()}
          </div>
          <div class="add-row">${X.stepper(1)}${U.button(`${I.cart}<span>${C.buttons.addToCart}</span>`, "primary")}</div>
          <p class="in-basket">${S.work.inBasket} <a href="#screens">${S.work.seeCart}</a></p>
          <p>${S.work.description}</p>
          <dl class="facts">${S.work.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
          <div class="maker">
            <div class="artist"><span class="artist__photo"><img src="img/${D.artist.photo}.webp" alt=""></span>
              <span class="artist__info"><span class="artist__name">${D.artist.name}</span><span class="artist__meta">${D.artist.craft} · ${D.artist.city}</span></span></div>
            <p class="maker__story">${D.artist.bio}</p>
            <a class="maker__more" href="#screens">${S.work.readMore}</a>
          </div>
          ${reportListing(report)}
        </div>
      </article></div>`, report ? "phone" : "desktop");
  };

  window.DS.screensBuyer = { chooser, shop, work, buyerArt, artistArt };
})();
