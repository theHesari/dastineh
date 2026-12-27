/* Buyer screens: the chooser (/), /shop and the product page (/works/[id]). /shop and the product page are the
   rules sheet's own screens (js/v2-screens-*.js), so the kit and v2.html cannot drift apart. */
(function () {
  const { icons: I, copy: C, ui: U, shell: X, v2screens: V2 } = window.DS;
  const H = C.hero, S = C.screen;

  // src/components/DoorArt: one line drawing per door; the one accent stroke per door is that side's colour.
  const art = (body) => `<svg class="door-art" viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const buyerArt = art('<path d="M50 26h20M53 26v9c0 5-15 11-15 33 0 19 10 32 22 32s22-13 22-32c0-22-15-28-15-33v-9" /> <path d="M41 62c12 5 26 5 38 0M40 76c13 5 27 5 40 0" /> <path d="M42 106h36" /> <path class="da-seal" d="M80 40l8 8" /> <rect class="da-seal" x="84" y="46" width="12" height="12" rx="1.5" />');
  const artistArt = art('<path d="M45 46c-4 24 2 44 15 44s19-20 15-44" /> <ellipse cx="60" cy="46" rx="15" ry="4" /> <ellipse cx="60" cy="92" rx="34" ry="7" /> <path d="M26 92v12c0 4 15 7 34 7s34-3 34-7V92" /> <path class="da-indigo" d="M14 84c-3 5-3 11 0 16M106 84c3 5 3 11 0 16" />');

  // src/components/ChooserDoors: two equal doors (the one centred layout besides empty and system pages), each a
  // drawing, a verse and a text button. Accent moments: the logo and one stroke in each drawing.
  const door = (cls, drawing, verse, poet, label) => `
    <div class="doors__half ${cls}"><div class="doors__inner">${drawing}${U.verse(verse, poet, "hero")}
      <a class="b b--txt" href="#screens">${label}${I.arrow}</a></div></div>`;
  const chooser = () => X.frame(S.labels.chooser, `
    ${X.header("none", { signedIn: false })}
    <div class="doors">
      ${door("", buyerArt, H.buyerVerse, H.buyerPoet, S.doors.buyer)}
      ${door("doors__half--artist", artistArt, H.artistVerse, H.artistPoet, S.doors.artist)}
    </div>`, "desktop", { foot: false });

  const shop = (phone) => V2.shop(phone ? "phone" : "desktop");
  const work = (report = false) => V2.work(report ? "phone" : "desktop", { report });

  window.DS.screensBuyer = { chooser, shop, work, buyerArt, artistArt };
})();
