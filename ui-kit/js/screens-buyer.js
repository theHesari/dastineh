/* Buyer screens: the chooser (/), /shop and the product page (/works/[id]). /shop and the product page are the
   rules sheet's own screens (js/v2-screens-*.js), so the kit and v2.html cannot drift apart. */
(function () {
  const { icons: I, copy: C, ui: U, shell: X, v2screens: V2, art: A } = window.DS;
  const H = C.hero, S = C.screen;

  // src/components/DoorArt: the hand-print drawings from js/art.js (the jar for buyers, the potter's wheel for artists).
  const buyerArt = A.svg("jar", "door-art"), artistArt = A.svg("pot", "door-art");

  // src/components/ChooserDoors: two equal doors (the one centred layout besides empty and system pages), each a
  // drawing, a verse and a text button. Accent moments: the logo only; drawings do not count (§1).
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
