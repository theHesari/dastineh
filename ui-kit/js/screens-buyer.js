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

  // src/components/ShopHero: the first screen is the hero alone — 40% of the window as air, then the verse,
  // search and chips (occasions | types), and a round arrow at the bottom centre that scrolls to the works.
  const chips = () => `
    <div class="chip-row">${H.occasions.map((t) => `<a class="chip" href="#screens">${t}</a>`).join("")}<span class="chip-divider" aria-hidden="true"></span>${H.spaces.map((t) => `<a class="chip" href="#screens">${t}</a>`).join("")}</div>`;
  const shop = (phone) => X.frame(phone ? S.labels.shopPhone : S.labels.shop, `
    ${X.header("buyer", { phone })}
    <section class="shop-hero">
      ${U.verse(H.buyerVerse, H.buyerPoet, "hero")}
      ${U.search(phone ? "shop-p" : "shop-d")}
      ${chips()}
      <button type="button" class="scroll-cue" aria-label="${S.seeWorks}">${I.down}</button>
    </section>
    ${X.strip(phone ? 2 : 4)}`, phone ? "phone" : "desktop");

  // src/components/WorkDetail: photo | details, both sticky on wide screens; one primary (add to basket).
  const work = () => {
    const p = D.products[0];
    return X.frame(S.labels.work, `
      ${X.header("buyer", { cartCount: 2 })}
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
          <a class="report-link" href="#screens">${S.work.report}</a>
        </div>
      </article></div>`);
  };

  window.DS.screensBuyer = { chooser, shop, work, buyerArt, artistArt };
})();
