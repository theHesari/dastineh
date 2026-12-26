/* Owner's pick needed (2026-12-27): badge and banner options. Each option shows the buy side and its sell-side twin.
   Nothing here is built yet; the chosen option replaces the current kit component, then the app follows. */
(function () {
  const { icons: I, data: D, ui: U, shell: X, copy: C } = window.DS;
  const H = C.hero;
  const p = D.products;

  const option = (key, title, note, body, pick) => `
    <article class="opt">
      <header class="opt__head"><span class="opt__key">${key}</span><h3>${title}</h3>${pick ? `<span class="opt__pick">پیشنهاد من</span>` : ""}</header>
      <p class="opt__note">${note}</p>
      <div class="opt__body">${body}</div>
    </article>`;

  // ── Verified badge: three ways, none of them a circle around the square seal ─────────────────────────
  const card = (w, mode) => `
    <a class="card" href="#proposals">
      <div class="card__media"><img src="img/${w.img}.webp" alt="">${mode === "stamp" ? `<span class="pb-stamp">${I.seal(C.badge)}</span>` : ""}</div>
      <div class="card__body">
        <span class="card__title">${w.title}</span>
        <span class="card__maker">${w.maker}${mode === "signed" ? `<span class="pb-signed" title="${C.badge}">${I.seal(C.badge)}</span>` : ""} · ${w.city}</span>
        <span class="card__price">${U.price(w.price)}</span>
        ${mode === "caption" ? `<span class="pb-caption">${I.seal(C.badge)}${C.badge}</span>` : ""}
      </div>
    </a>`;
  const badgeRow = (mode) => `
    <div class="opt__pair">
      <div><span class="opt__side">خرید — کارت‌ها</span><div class="pb-cards">${card(p[3], mode)}${card(p[7], mode)}</div></div>
      <div><span class="opt__side">فروش — داشبورد هنرمند</span><div class="pb-dash">
        <strong>${D.artist.name}</strong>${mode === "signed" ? `<span class="pb-signed">${I.seal(C.badge)}</span>` : ""}
        ${mode === "caption" ? `<span class="pb-caption">${I.seal(C.badge)}${C.badge}</span>` : ""}
        ${mode === "stamp" ? `<span class="pb-stamp pb-stamp--inline">${I.seal(C.badge)}</span>` : ""}
        <span class="caption">${D.artist.craft} · ${D.artist.city}</span></div></div>
    </div>`;
  const badges = `
    ${option("الف", "Signed — the seal beside the name", "Like a stamp next to a signature: the seal sits right after the maker's name, 20px, no chip, nothing on the photo. Screen readers hear «دست‌ساز تأییدشده». Ties to the brand idea (امضا).", badgeRow("signed"), true)}
    ${option("ب", "Stamp — the seal printed on the photo", "The square seal itself, 28px, on a white square with the seal's own 4px corners, in the photo's corner. Reads as a mark pressed onto the work.", badgeRow("stamp"))}
    ${option("ج", "Caption — a quiet line under the price", "No overlay: a small seal and the words «دست‌ساز تأییدشده» in seal red under the price. Most explicit, most text.", badgeRow("caption"))}`;

  // ── /shop banner (and its /sell twin) ─────────────────────────────────────────────────────────────
  const materials = [["mat-clay", "سفال"], ["mat-copper", "مس"], ["mat-wool", "پشم"], ["mat-silver", "نقره"], ["mat-wood", "چوب"], ["mat-reed", "حصیر"]];
  const matRow = (label) => `
    <div class="pm-row"><span class="pm-label">${label}</span>
      <div class="pm-strip">${materials.map(([img, name]) => `<a class="pm-tile" href="#proposals"><img src="img/${img}.webp" alt=""><span>${name}</span></a>`).join("")}</div></div>`;
  let n = 0;
  const heroText = (side) => side === "buy"
    ? `${U.verse(H.buyerVerse, H.buyerPoet, "hero")}${U.search(`pb-${n++}`)}`
    : `${U.verse(H.artistVerse, H.artistPoet, "hero")}<a class="btn btn--artist" href="#proposals">${C.screen.doors.artist}</a>`;
  const materialsHero = (side) => X.frame(side === "buy" ? "/shop" : "/sell", `
    ${X.header(side === "buy" ? "buyer" : "artist")}
    <section class="pm-hero">${heroText(side)}${matRow(side === "buy" ? "از چه ساخته شده؟" : "با چه جنسی کار می‌کنید؟")}</section>`);
  const handsHero = (side) => X.frame(side === "buy" ? "/shop" : "/sell", `
    ${X.header(side === "buy" ? "buyer" : "artist")}
    <section class="ph-hero ${side === "sell" ? "ph-hero--sell" : ""}">
      <div class="ph-text">${heroText(side)}</div>
      <figure class="ph-photo"><img src="img/${side === "buy" ? "artist-loom" : "artist-metal"}.webp" alt="">
        <figcaption>${side === "buy" ? "دستانِ نرگس بهرامی، گلیم‌باف، شیراز" : "دستانِ علی رضایی، مسگر، کاشان"}</figcaption></figure>
    </section>`);
  const banners = `
    ${option("الف", "Materials — what it is made of", "Under the search, six close-ups of materials (clay, copper, wool, silver, wood, reed) — texture, not product shots. Each opens the works in that material. On /sell the same strip asks «با چه جنسی کار می‌کنید؟» and leads into sign-up. No frame shapes, no stock 'hero image'.", `<div class="opt__stack">${materialsHero("buy")}${materialsHero("sell")}</div>`, true)}
    ${option("ب", "Hands — a maker at work, credited", "Verse and search on one side, one photo of a maker's hands on the other, with a caption naming who and where (the signature idea). /sell mirrors it with another maker and the sign-up button.", `<div class="opt__stack">${handsHero("buy")}${handsHero("sell")}</div>`)}
    ${option("ج", "Calm — back to before Phase 8", "Verse, search and the chip row on white, no picture (the kit's current «خرید» screen below), with less air above than the old 40%.", "")}`;

  window.DS.proposalsA = { option, badges, banners };
})();
