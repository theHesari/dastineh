/* Option 2: two /sell layouts that vary the rhythm, each with its /shop twin. Built from the v2 parts and the real copy.
   The coloured band is the page's one band, so the closing cream band becomes a plain margin section.
   Accent moments stay three: the logo, «فروش را شروع کنید» (or the search button on /shop), nothing in the nav. */
(function () {
  const { copy: C, data: D, icons: I, v2: P } = window.DS;
  const V = C.v2, L = C.landing, H = C.hero, S = C.screen.sell, O = C.options.sell, M = D.makers;
  let k = 0;
  const uid = (p) => `${p}-${++k}`;

  const hero = (side) => {
    const m = side === "sell" ? M.maryam : M.narges;
    const text = side === "sell"
      ? `<div class="hero__verse"><h1 class="t-display">${H.artistVerse}</h1><p class="t-caption quiet">${H.artistPoet}</p></div>
         <p class="t-lead">${V.sellHeroLine}</p><div class="hero__acts"><a class="b b--pri" href="#">${H.startSelling}${I.arrow}</a><a class="b b--txt" href="#">${S.plansTitle}</a></div>`
      : `<div class="hero__verse"><h1 class="t-display">${H.buyerVerse}</h1><p class="t-caption quiet">${H.buyerPoet}</p></div>${P.search(uid("o"))}`;
    return `<section class="wrap"><div class="g hero"><div class="hero__text c7">${text}</div>
      <figure class="hero__photo">${P.frame(m.img, { alt: L.hands(m.name, m.craft, m.city) })}<figcaption>${L.hands(m.name, m.craft, m.city)}</figcaption></figure></div></section>`;
  };

  // A full-width coloured band holding one margin section. tone "tint" (side tint, paper panels) | "deep" (side colour, paper text).
  const band = (tone, [title, lead], body) => `
    <section class="oband oband--${tone} ${tone === "deep" ? "on-dark" : ""}"><div class="wrap"><div class="g ms">
      <div class="ms__head c3"><h2 class="t-title">${title}</h2><p class="t-body quiet">${lead}</p></div>
      <div class="ms__body sub">${body}</div></div></div></section>`;

  const plans = (tone) => band(tone, [S.plansTitle, S.why[0][1]], S.plans.map(([name, price, fee]) => `
    <div class="plan opanel c3"><h3>${name}</h3><p class="plan__price num">${price}<small>${S.perMonth}</small></p><p>${fee}</p>${P.btn(V.choosePlan, "sec")}</div>`).join("")
    + `<p class="plans__note c3">${S.plansNote}</p>`);

  // 2الف: the three steps on one numbered line; what happens after review under it.
  const timeline = () => P.section([S.processTitle, V.processLead], `
    <ol class="tl c9 sub">${S.steps.map(([t, d], i) => `<li class="tl__step c3"><span class="tl__n num">${P.fa.format(i + 1)}</span><h3>${t}</h3><p>${d}</p>${i === 2 ? P.pill("neutral", S.soon) : ""}</li>`).join("")}</ol>
    <div class="outcomes c9 sub"><p class="outcomes__label c9">${V.outcomesLabel}</p>${S.outcomes.map(([t, d]) => `<div class="outcome c3"><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>`);

  const figures = () => P.section(O.why, O.figures.map(([n, unit, d]) => `
    <div class="fig c3"><p class="fig__n num">${n}</p><p class="t-body t-strong">${unit}</p><p class="t-small quiet">${d}</p></div>`).join(""));

  const steps = () => P.section([S.processTitle, V.processLead], S.steps.map(([t, d], i) => `
    <div class="step c3"><span class="step__n">${P.fa.format(i + 1)}</span><h3>${t}</h3><p>${d}</p>${i === 2 ? P.pill("neutral", S.soon) : ""}</div>`).join(""));

  const sellers = () => P.section(L.sell.artist, [M.narges, M.ali, M.sara].map((x) => `
    <a class="seller c3" href="#">${P.frame(x.img, { sq: true })}<span class="t-body t-strong">${x.name}</span><span class="t-caption quiet">${x.craft}، ${x.city}</span></a>`).join(""), { more: L.more });

  // 2ب: one maker's sentence, large, with their photo at the end side. The section title stays for readers (as on the occasion page).
  const quote = (title, m, more) => `
    <section class="wrap oq"><div class="g"><h2 class="vh">${title}</h2>
      <figure class="oq__text c7"><blockquote class="t-title oq__q">«${m.line}»</blockquote>
        <figcaption class="al__who"><span class="t-body t-strong">${m.name}</span><span class="t-caption quiet">${m.craft}، ${m.city}</span></figcaption>
        <a class="b b--txt" href="#">${more}${I.arrow}</a></figure>
      <div class="oq__photo c5">${P.frame(m.img, { alt: L.hands(m.name, m.craft, m.city) })}</div></div></section>`;

  const facts = () => P.section([S.termsTitle, V.termsLead], `<dl class="facts c9">${S.items.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`);
  const faq = () => P.section(O.faq, `<div class="faq c9">${O.questions.map((q, i) => `
    <details class="faq__item" ${i === 0 ? "open" : ""}><summary><span>${q}</span>${P.ic.chev}</summary><p>${S.items[i][1]}</p></details>`).join("")}</div>`);

  const closing = ([title, lead, cta]) => P.section([title, lead], `<div class="c9"><a class="b b--sec" href="#">${cta}${I.arrow}</a></div>`);
  const ask = () => P.section(L.sell.ask, `<div class="c9">${P.ask(uid("o-ask"), L.sell.askPh, { phone: true })}</div>`);

  const occasions = (tone) => band(tone, L.buy.occasions, V.occasionTiles.map(([img, name, n]) => `
    <a class="tile c3" href="#">${P.frame(img)}<span class="t-body t-strong">${name}</span><span class="t-caption quiet">${n}</span></a>`).join(""));
  const fresh = () => P.rowSection(L.buy.fresh, D.products.slice(0, 8).map((p) => P.card(p)).join(""), { more: L.more });
  const artistLine = () => P.section(L.buy.artist, `
    <div class="al c9 sub"><div class="al__photo c3">${P.frame(M.maryam.img, { sq: true })}</div>
      <figure class="al__text c6"><blockquote class="t-lead">«${D.artist.bio}»</blockquote>
        <figcaption class="al__who"><span class="t-body t-strong">${M.maryam.name}</span><span class="t-caption quiet">${M.maryam.craft}، ${M.maryam.city}</span></figcaption>
        <a class="b b--txt" href="#">${L.fullStory}${I.arrow}</a></figure></div>`);
  const wish = () => P.section(L.buy.wish, `<div class="c9">${P.ask(uid("o-wish"), L.buy.wishPh)}</div>`);

  // o: 0 = الف (tint band), 1 = ب (deep band). Returns the /sell screen and its /shop twin.
  const variant = (o) => {
    const [letter] = O.options[o], [sl, bl] = O.labels(letter), tone = o === 0 ? "tint" : "deep";
    const sellBody = o === 0
      ? `${hero("sell")}${timeline()}${sellers()}${figures()}${plans(tone)}${facts()}${ask()}`
      : `${hero("sell")}${steps()}${quote(L.sell.artist[0], M.ali, O.allArtists)}${plans(tone)}${faq()}${ask()}`;
    const shopBody = o === 0
      ? `${hero("buy")}${fresh()}${occasions(tone)}${artistLine()}${wish()}`
      : `${hero("buy")}${fresh()}${occasions(tone)}${quote(L.buy.artist[0], M.maryam, L.fullStory)}${wish()}`;
    return [
      P.screen(sl, "sell", `${P.header("sell")}${sellBody}${closing(L.sell.band)}${P.footer()}`),
      P.screen(bl, "buy", `${P.header("buy")}${shopBody}${closing(L.buy.band)}${P.footer()}`),
    ];
  };

  window.DS.optionsSell = { variant };
})();
