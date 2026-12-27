/* Sell landing (/sell), the owner's pick (spec/DESIGN-SYSTEM.md §10): the /shop header, hero and margin sections,
   with the process as a numbered timeline, the reasons as large figures and the plans on a full-width indigo-tint
   band with paper panels. That band is the page's one band, so the closing invitation is a plain margin section.
   Sell side only: /shop keeps its own layout. */
(function () {
  const { copy: C, data: D, icons: I, v2: P } = window.DS;
  const V = C.v2, L = C.landing, H = C.hero, S = C.screen.sell;

  // Accent moments: the logo and «فروش را شروع کنید» (no nav item is current on the landing).
  const sell = (kind) => {
    const M = D.makers, m = M.maryam;
    const hero = `
      <section class="wrap"><div class="g hero">
        <div class="hero__text c7">
          <div class="hero__verse"><h1 class="t-display">${H.artistVerse}</h1><p class="t-caption quiet">${H.artistPoet}</p></div>
          <p class="t-lead">${V.sellHeroLine}</p>
          <div class="hero__acts"><a class="b b--pri" href="#">${H.startSelling}${I.arrow}</a>
            <a class="b b--txt" href="#">${S.plansTitle}</a></div>
        </div>
        <figure class="hero__photo">${P.frame(m.img, { alt: L.hands(m.name, m.craft, m.city) })}
          <figcaption>${L.hands(m.name, m.craft, m.city)}</figcaption></figure>
      </div></section>`;

    // The three steps on one numbered line; what happens after review under it.
    const process = P.section([S.processTitle, V.processLead], `
      <ol class="tl c9 sub">${S.steps.map(([t, d], i) => `
        <li class="tl__step c3"><span class="tl__n num">${P.fa.format(i + 1)}</span><h3>${t}</h3><p>${d}</p>${i === 2 ? P.pill("neutral", S.soon) : ""}</li>`).join("")}</ol>
      <div class="outcomes c9 sub"><p class="outcomes__label c9">${V.outcomesLabel}</p>${S.outcomes.map(([t, d]) => `
        <div class="outcome c3"><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>`);

    const sellers = P.section(L.sell.artist, [M.narges, M.ali, M.sara].map((x) => `
      <a class="seller c3" href="#">${P.frame(x.img, { sq: true })}<span class="t-body t-strong">${x.name}</span><span class="t-caption quiet">${x.craft}، ${x.city}</span></a>`).join(""), { more: L.more });

    const figures = P.section([S.whyTitle, V.sell.whyLead], V.sell.figures.map(([n, unit, d]) => `
      <div class="fig c3"><p class="fig__n num">${n}</p><p class="t-body t-strong">${unit}</p><p class="t-small quiet">${d}</p></div>`).join(""));

    const plans = `
      <section class="tint-band"><div class="wrap"><div class="g ms">
        <div class="ms__head c3"><h2 class="t-title">${S.plansTitle}</h2><p class="t-body quiet">${S.why[0][1]}</p></div>
        <div class="ms__body sub">${S.plans.map(([name, price, fee]) => `
          <div class="plan c3"><h3>${name}</h3><p class="plan__price num">${price}<small>${S.perMonth}</small></p><p>${fee}</p>
            ${P.btn(V.choosePlan, "sec")}</div>`).join("")}<p class="plans__note c3">${S.plansNote}</p></div>
      </div></div></section>`;

    const terms = P.section([S.termsTitle, V.termsLead], `<dl class="facts c9">${S.items.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`);
    const ask = P.section(L.sell.ask, `<div class="c9">${P.ask("question", L.sell.askPh, { phone: true })}</div>`);
    const [bt, bl, cta] = L.sell.band;
    const closing = P.section([bt, bl], `<div class="c9"><a class="b b--sec" href="#">${cta}${I.arrow}</a></div>`);
    return P.screen(V.labels.sell, "sell", `${P.header("sell")}${hero}${process}${sellers}${figures}${plans}${terms}${ask}${closing}${P.footer()}`, kind);
  };

  window.DS.v2screens = Object.assign(window.DS.v2screens || {}, { sell });
})();
