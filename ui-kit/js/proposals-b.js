/* Owner's pick needed (2026-12-27): section headers, the artist intro, the request form, and the sell-side twins. */
(function () {
  const { icons: I, data: D, ui: U, proposalsA: A, screensBuyer: SB } = window.DS;
  const p = D.products;
  const grid = (n) => `<div class="ps-grid">${p.slice(0, n).map(U.productCard).join("")}</div>`;

  // ── Section headers ───────────────────────────────────────────────────────────────────────────────
  const ledger = (title, line, more, body) => `
    <section class="ps-ledger"><div class="ps-ledger__head"><div><h2>${title}</h2><p>${line}</p></div><a href="#proposals">${more}${I.arrow}</a></div>${body}</section>`;
  const margin = (title, line, body) => `
    <section class="ps-margin"><div class="ps-margin__title"><h2>${title}</h2><p>${line}</p></div><div class="ps-margin__body">${body}</div></section>`;
  const sellSteps = `<div class="ps-steps">${["صفحه‌تان را بسازید", "کارتان را بگذارید", "تیم دستینه بررسی می‌کند"].map((t) => `<div><span>${I.check}</span>${t}</div>`).join("")}</div>`;
  const sections = `
    ${A.option("الف", "Ledger — title and a way out on one line", "Title and a one-line reason on the start side, «همه را ببینید» on the end side, a hairline under the row. Left-to-right scanning like a shop window label; works and steps below.", `
      <div class="opt__pair"><div><span class="opt__side">خرید</span>${ledger("تازه از کارگاه‌ها", "کارهایی که همین هفته رسیده‌اند.", "همه را ببینید", grid(3))}</div>
      <div><span class="opt__side">فروش</span>${ledger("از ثبت‌نام تا انتشار", "سه قدم؛ آموزش لازم نیست.", "قوانین و شرایط", sellSteps)}</div></div>`, true)}
    ${A.option("ب", "Margin — the title lives in the margin", "On wide screens the section title sits in a narrow column beside the content, like a note in a book's margin; on phones it stacks. Breaks the 'centred title over a grid' repetition.", `
      <div class="opt__stack">${margin("تازه از کارگاه‌ها", "کارهایی که همین هفته رسیده‌اند.", grid(3))}${margin("از ثبت‌نام تا انتشار", "سه قدم؛ آموزش لازم نیست.", sellSteps)}</div>`)}`;

  // ── Artist intro: short, a reason to click, not the artist page again ─────────────────────────────
  const makers = [
    { name: "نرگس بهرامی", craft: "گلیم‌باف", city: "شیراز", img: "artist-loom", line: "گلیم را روی دار افقی می‌بافم، با پشمی که خودم با روناس و پوست انار رنگ می‌کنم." },
    { name: "علی رضایی", craft: "مسگر", city: "کاشان", img: "artist-metal", line: "مسگری کار خانوادگی ماست و من نسل سوم این کارگاهم." },
    { name: "سارا نوری", craft: "نقره‌کار", city: "اصفهان", img: "artist-jeweler-bench", line: "فیروزه‌ی گوشواره‌هایم را از نیشابور می‌گیرم." },
  ];
  const oneLine = (m, more) => `
    <figure class="pa-one"><blockquote>«${m.line}»</blockquote>
      <figcaption><img src="img/${m.img}.webp" alt=""><span><strong>${m.name}</strong><span class="caption">${m.craft}، ${m.city}</span></span><a href="#proposals">${more}${I.arrow}</a></figcaption></figure>`;
  const three = `<div class="pa-three">${makers.map((m) => `
    <a class="pa-card" href="#proposals"><img src="img/${m.img}.webp" alt=""><strong>${m.name}</strong><span class="caption">${m.craft}، ${m.city}</span><p>«${m.line}»</p></a>`).join("")}</div>`;
  const artists = `
    ${A.option("الف", "One line — a sentence that makes you curious", "One sentence from the artist's own story, large, in quotation marks; under it a small square photo, name, craft and city, and «داستان کامل». About a third of the old height; no works, no badge, no bio. On /sell the same block shows a maker who sells here, linking to their page.", `
      <div class="opt__pair"><div><span class="opt__side">خرید</span>${oneLine(makers[0], "داستان کامل")}</div><div><span class="opt__side">فروش</span>${oneLine(makers[1], "صفحه‌ی او در دستینه")}</div></div>`, true)}
    ${A.option("ب", "Three makers — faces of the market", "Three small cards, each a square photo, name, craft, city and one line of their story. More people, less of each; a row that invites browsing. Same row on /sell under «هنرمندانی که اینجا می‌فروشند».", three)}`;

  // ── Request form (and its sell twin): not a centred vertical stack ────────────────────────────────
  const inline = (title, line, ph, extra) => `
    <section class="pw-inline"><div><h2>${title}</h2><p>${line}</p></div>
      <div class="pw-inline__form"><div class="search pw-box"><input class="search__input" placeholder="${ph}"><button class="btn btn--outline search__go" type="button">بفرستید</button></div>
      <button type="button" class="pw-more">+ ${extra}</button></div></section>`;
  const wishes = `
    ${A.option("الف", "Inline — one line, like the search", "Question on the start side; on the end side one rounded field with «بفرستید» inside (the approved search shape). The mobile number appears only if they tap «شماره‌ی موبایلم را هم بگذارم». On /sell the same block asks artists for questions about selling.", `
      <div class="opt__stack">${inline("چیزی را که می‌خواستید پیدا نکردید؟", "بنویسید؛ به هنرمندان می‌گوییم دنبال چه هستید.", "مثلاً سرویس چای‌خوری مسی برای شش نفر", "شماره‌ی موبایلم را هم بگذارم")}
      ${inline("سؤالی درباره‌ی فروش دارید؟", "بپرسید؛ تیم دستینه جواب می‌دهد.", "مثلاً کار شکستنی را چطور بسته‌بندی کنم؟", "شماره‌ی موبایلم را هم بگذارم")}</div>`, true)}`;

  // ── The liked «هنرمند هستید؟» band, and its twin on /sell ─────────────────────────────────────────
  const bands = `
    ${A.option("✓", "Twin bands — each landing invites the other side", "Kept as you liked it on /shop (indigo, the wheel drawing). /sell gets the twin: seal-tint, the jar drawing, «دنبال کار دست‌ساز هستید؟» and «کارها را ببینید».", `
      <div class="opt__stack"><div class="pband pband--artist">${SB.artistArt}<div><strong>هنرمند هستید؟</strong><span>کارتان را با امضای خودتان در دستینه بفروشید.</span></div><a class="btn btn--ghost-artist" href="#proposals">فروش را شروع کنید${I.arrow}</a></div>
      <div class="pband pband--buyer">${SB.buyerArt}<div><strong>دنبال کار دست‌ساز هستید؟</strong><span>کارهایی که هر کدام امضای هنرمندش را دارد.</span></div><a class="btn btn--ghost" href="#proposals">کارها را ببینید${I.arrow}</a></div></div>`)}`;

  window.DS.proposals = () => U.section("proposals", ["انتخاب‌ها", "Owner's pick — 2026-12-27", "هر گزینه سمت خرید و همتای سمت فروشش را نشان می‌دهد. یکی را انتخاب کنید تا جای جزء فعلی کیت را بگیرد و بعد در سایت ساخته شود."], `
    <h3 class="opt-group">۱. نشان «دست‌ساز تأییدشده»</h3>${A.badges}
    <h3 class="opt-group">۲. بالای صفحه‌ی خرید و فروش</h3>${A.banners}
    <h3 class="opt-group">۳. سر بخش‌ها</h3>${sections}
    <h3 class="opt-group">۴. آشنایی با هنرمند</h3>${artists}
    <h3 class="opt-group">۵. «پیدا نکردید؟» و همتای فروشش</h3>${wishes}
    <h3 class="opt-group">۶. دعوت از سمت دیگر</h3>${bands}`);
})();
