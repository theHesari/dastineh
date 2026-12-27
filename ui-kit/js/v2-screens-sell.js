/* Sell landing (/sell): the /shop twin in indigo — same header, hero, margin sections, band and footer. */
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

    const steps = S.steps.map(([t, d], i) => `
      <div class="step c3"><span class="step__n">${P.fa.format(i + 1)}</span><h3>${t}</h3><p>${d}</p>${i === 2 ? P.pill("neutral", S.soon) : ""}</div>`).join("");
    const outcomes = `<div class="outcomes c9 sub"><p class="outcomes__label c9">${V.outcomesLabel}</p>${S.outcomes.map(([t, d]) => `
      <div class="outcome c3"><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>`;
    const process = P.section([S.processTitle, V.processLead], steps + outcomes);

    const sellers = P.section(L.sell.artist, [M.narges, M.ali, M.sara].map((x) => `
      <a class="seller c3" href="#">${P.frame(x.img, { sq: true })}<span class="t-body t-strong">${x.name}</span><span class="t-caption quiet">${x.craft}، ${x.city}</span></a>`).join(""), { more: L.more });

    const plans = P.section([S.plansTitle, S.why[0][1]], S.plans.map(([name, price, fee]) => `
      <div class="plan c3"><h3>${name}</h3><p class="plan__price num">${price}<small>${S.perMonth}</small></p><p>${fee}</p>
        ${P.btn(V.choosePlan, "sec")}</div>`).join("") + `<p class="plans__note c3">${S.plansNote}</p>`);

    const terms = P.section([S.termsTitle, V.termsLead], `<dl class="facts c9">${S.items.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`);
    const ask = P.section(L.sell.ask, `<div class="c9">${P.ask("question", L.sell.askPh, { phone: true })}</div>`);
    return P.screen(V.labels.sell, "sell", `${P.header("sell")}${hero}${process}${sellers}${plans}${terms}${ask}${P.band(L.sell.band)}${P.footer()}`, kind);
  };

  window.DS.v2screens = Object.assign(window.DS.v2screens || {}, { sell });
})();
