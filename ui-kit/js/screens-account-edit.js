/* Account edits (2026-12-28): «ویرایش معرفی» with name and photo, «ویرایش کار» with «حذف این کار» and its confirm,
   the plan step a new artist takes before the first work, and a buyer's «ویرایش نام». Built from the form page, fields,
   upload frame, plan panels, confirm dialog and toast already in the kit — no new parts. */
(function () {
  const { icons: I, copy: C, data: D, ui: U, v2: P, screensArtist: A } = window.DS;
  const K = C.account, F = C.form, S = C.screen, P2 = C.ops.plan, money = new Intl.NumberFormat("fa-IR");
  const { formPage, field } = A;
  const fee = { studio: 490000, pro: 1490000 }, pct = { studio: "۱۰٪", pro: "۴٪" };
  const upload = (id, label, hint) => `<div class="field"><span class="visually-hidden">${label}</span>
    <label class="upload" for="${id}">${I.image}<span class="t-small">${F.upload}</span></label>
    <input class="visually-hidden" id="${id}" type="file" accept="image/*"><span class="field__note">${hint}</span></div>`;

  // src/features/about/AboutForm + ProfileFields: the story form, with the name and the square photo first.
  const aboutEdit = () => { const E = K.aboutEdit, a = D.artist; return formPage(K.labels.aboutEdit, E.title, E.sub, `
    ${field("e-name", E.name, `<input id="e-name" value="${a.name}">`)}
    <div class="stack" style="--gap: var(--sp-2)"><span class="acc-head__photo" style="width:72px">${P.frame(a.photo, { sq: true, craft: "user" })}</span>
      ${upload("e-photo", E.photo, E.photoHint)}<label class="row t-small"><input type="checkbox"> ${E.removePhoto}</label></div>
    ${field("e-craft", S.about.craft, `<input id="e-craft" value="${a.craft}">`)}
    ${field("e-city", `${S.about.city} <span class="quiet">${F.optional}</span>`, `<input id="e-city" value="${a.city}">`)}
    ${field("e-bio", S.about.bio, `<textarea class="input" id="e-bio" rows="6">${a.bio}</textarea>`, S.about.bioHint)}`, E.save); };

  // src/features/works/WorkForm with a work: prefilled, the current photo kept unless replaced; DeleteWork under it.
  const workEdit = () => { const E = K.workEdit, p = D.products[0]; return formPage(K.labels.workEdit, E.title, E.sub, `
    <div style="width:120px">${P.frame(p.img, {})}</div>${upload("we-photo", F.photo, E.keepPhoto)}
    ${field("we-title", F.itemTitle, `<input id="we-title" value="${p.title}">`)}
    ${field("we-price", F.price, `<input id="we-price" inputmode="numeric" value="${money.format(p.price)}">`)}
    ${field("we-cat", F.category, `<select class="input" id="we-cat"><option selected>${S.categories[0]}</option>${S.categories.slice(1).map((c) => `<option>${c}</option>`).join("")}</select>`)}
    <details class="more" open><summary>${F.more}</summary><p class="t-small quiet">${F.moreBody}</p></details>`, E.save, { after: U.button(E.remove, "outline") }); };

  // confirmAction + toast after «حذف این کار».
  const workRemove = () => { const E = K.workEdit; return `<div class="grid-auto adm-feedback">
    <div class="specimen cream stack"><span class="kit-label">${S.states.confirm} · ${E.remove}</span>
      <div class="confirm" role="dialog" aria-label="${E.confirm}"><h3>${E.confirm}</h3><p>${E.confirmBody}</p>
        <div class="row scr--sell">${U.button(E.confirmYes)}${U.button(C.admin.confirm.cancel, "text")}</div></div></div>
    <div class="specimen stack"><span class="kit-label">${S.states.toast}</span>
      <div class="toast" role="status">${I.check}<span>${E.removed}</span><button type="button" aria-label="${C.admin.close}">×</button></div></div></div>`; };

  // src/features/plan/PlanChoice: the «طرح من» panels as radios; none picked until the artist picks (here: Pro).
  const planStep = (error = false) => { const E = K.planStep; return formPage(K.labels.plan, E.title, E.sub, `
    <fieldset class="my-plans"><legend class="visually-hidden">${E.title}</legend><ul>${Object.entries(P2.names).map(([k, n]) => `
      <li class="my-plan" ${k === "pro" && !error ? "data-current" : ""}><strong>${n}</strong><span class="my-plan__fee">${P2.monthly(money.format(fee[k]))}</span>
        <span class="my-plan__pct">${P2.commission(pct[k])}</span>
        <label class="my-plan__current"><input type="radio" name="kit-plan" ${k === "pro" && !error ? "checked" : ""}> ${n}${k === "pro" && !error ? ` · ${I.check}${E.chosen}` : ""}</label></li>`).join("")}</ul>
      <p class="my-plan__pct">${P2.note}</p></fieldset>
    ${error ? `<div class="field is-error"><span class="field__note" role="alert">${E.required}</span></div>` : ""}`, E.continue); };

  // src/features/profile/NameForm: a buyer's name, one field, the buyer's primary.
  const buyerName = () => formPage(K.labels.name, K.name.title, K.name.sub, field("bn-name", K.aboutEdit.name, '<input id="bn-name" value="لیلا">'), K.name.save, { side: "buyer" });

  window.DS.screensAccountEdit = { aboutEdit, workEdit, workRemove, planStep, buyerName };
})();
