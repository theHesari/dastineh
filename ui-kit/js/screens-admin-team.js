/* Admin queues, built like the app's team tables (src/features/admin/UsersTable, src/features/team/*):
   users, verification requests, reports, messages, occasions and featured works. Sample rows. */
(function () {
  const { copy: C, screensAdmin: S } = window.DS;
  const A = C.admin, T = A.team;
  const fa = new Intl.NumberFormat("fa-IR");
  const digits = (s) => s.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  const { shell, table, pill, btns, page, tools, listPage, pager } = S;
  const O = C.ops;
  const btn = (l) => `<button type="button" class="btn btn--text">${l}</button>`;

  // UsersTable: name, phone (ltr), role as a pill (team in seal), how often they ordered, when they joined; searchable.
  const people = [["لیلا کریمی", "09121234567", "buyer", 1, "۶ دی ۱۴۰۵"], ["نرگس بهرامی", "09173456789", "artist", 0, "۴ دی ۱۴۰۵"], ["سارا محمدی", "09125557788", "buyer", 2, "۲ دی ۱۴۰۵"],
    ["مریم احمدی", "09181112233", "artist", 1, "۲۰ آذر ۱۴۰۵"], ["پویا شریفی", "09120001122", "team", 0, "۱ آذر ۱۴۰۵"]];
  const users = () => shell("/admin/users", 4, listPage(A.nav[4], [O.exports.users], `<div class="adm-wrap">${tools}
    ${table(A.userCols, people.map(([n, ph, role, o, d]) => `<tr><td><a href="#screens">${n}</a></td><td><bdi dir="ltr">${digits(ph)}</bdi></td>
      <td>${pill(A.role[role], role === "team" ? "seal" : "")}</td><td>${fa.format(o)}</td><td>${d}</td></tr>`).join(""))}</div>${pager(1, 3)}`));

  // VerificationTable: status in words (with the team's reason when declined); actions by status; decline needs a reason.
  // src/api/verification listVerifications: waiting rows first; artists verified before requests were tracked come in
  // as «تأیید شد» with no date, so the badge can still be withdrawn.
  const decline = (label, id) => `<span class="adm-inline"><label class="visually-hidden" for="${id}">${T.verify.reason}</label><input id="${id}" class="adm-input" placeholder="${T.verify.reason}"><button type="button" class="btn btn--text">${label}</button></span>`;
  const vRows = [["کاوه یزدانی", "requested", null, "۵ دی ۱۴۰۵"], ["نرگس بهرامی", "reviewing", null, "۴ دی ۱۴۰۵"], ["فاطمه ریگی", "declined", "نمونه‌ی رسیده با عکس‌های کار یکی نبود.", "۳ دی ۱۴۰۵"], ["مریم احمدی", "approved", null, "۲ دی ۱۴۰۵"], ["علی رضایی", "approved", null, "—"]];
  const verifications = () => shell("/admin/verifications", 5, page(A.nav[5],
    table(T.columns, vRows.map(([n, st, why, d], i) => `<tr><td>${n}</td><td>${T.vStatus[st]}${why ? `<span class="adm-reason">${T.reasonBy(why)}</span>` : ""}</td><td>${d}</td>
      <td><div class="adm-actions">${st === "requested" ? `<button type="button" class="btn btn--text">${T.verify.received}</button>` : ""}${st !== "approved" ? `<button type="button" class="btn btn--text">${T.verify.approve}</button>` : ""}
        ${decline(st === "approved" ? T.verify.withdraw : T.verify.decline, `adm-v${i}`)}</div></td></tr>`).join(""), [3])));

  // ReportTables: open reports (reasons joined, count), then hidden works with «نمایش دوباره».
  const R = T.reports, why = T.reportReasons;
  const open = [["گلدان کوچک فیروزه‌ای", "کاوه یزدانی", [why.factory, why.misleading], 2, "۵ دی ۱۴۰۵"], ["پتوی قلاب‌بافی رنگی", "مینا رحیمی", [why.resold], 1, "۴ دی ۱۴۰۵"]];
  // ReportTables → «گزارش‌های بسته‌شده»: how each report ended, how many, who closed it and when; a dismissed one can be reopened.
  const closed = [["کاسه‌ی چینی گل‌سرخی", "hidden", 3, "پویا شریفی", "۲۹ آذر ۱۴۰۵"], ["سینی مسی قلم‌زنی", "dismissed", 1, "نگار فرهادی", "۲۶ آذر ۱۴۰۵"]];
  const reports = () => shell("/admin/reports", 6, page(A.nav[6], `
    <section class="adm-section"><h2>${R.open}</h2>${table([R.work, T.columns[0], R.reasons, R.count, T.columns[2], T.columns[3]],
      open.map(([w, n, rs, c, d]) => `<tr><td><a href="#screens">${w}</a></td><td>${n}</td><td>${rs.join("، ")}</td><td>${fa.format(c)}</td><td>${d}</td><td>${btns([R.dismiss, R.hide])}</td></tr>`).join(""), [2, 5])}</section>
    <section class="adm-section"><h2>${R.hidden}</h2>${table([R.work, T.columns[0], T.columns[2], T.columns[3]],
      `<tr><td>کاسه‌ی چینی گل‌سرخی</td><td>حمید صالحی</td><td>۲۹ آذر ۱۴۰۵</td><td>${btns([R.unhide])}</td></tr>`, [3])}</section>
    <section class="adm-section"><h2>${O.reports.resolved}</h2>${table([R.work, T.columns[1], O.reports.count, O.reports.by, T.columns[2], T.columns[3]],
      closed.map(([w, res, c, by, d]) => `<tr><td>${w}</td><td>${O.reports.resolution[res]}</td><td>${fa.format(c)}</td><td>${by}</td><td>${d}</td>
      <td>${res === "dismissed" ? btns([O.reports.reopen]) : ""}</td></tr>`).join(""), [5])}</section>`));

  // app/admin/messages: the title «پیام‌ها», chips «باز» / «بسته‌شده». Open → WishTable: kind, message, phone, date, and a
  // reply note with «ثبت و بستن». Closed → ClosedWishTable: kind, message, the note, who closed it, the close date.
  const W = A.wish, M = O.messages;
  const wishes = [["wish", "سرویس چای‌خوری مسی برای شش نفر", "09121234567", "۶ دی ۱۴۰۵"], ["question", "کار شکستنی را چطور بسته‌بندی کنم؟", "09173456789", "۵ دی ۱۴۰۵"], ["wish", "رومیزی ترمه‌ی بزرگ برای میز هشت‌نفره", null, "۳ دی ۱۴۰۵"]];
  const reply = (id) => `<span class="adm-inline"><label class="visually-hidden" for="${id}">${M.reply}</label><input id="${id}" class="adm-input adm-input--wide" maxlength="500" placeholder="${M.reply}"><button type="button" class="btn btn--text">${M.close}</button></span>`;
  const shut = [["wish", "قاب آینه‌ی خاتم برای هدیه‌ی عروسی", "تماس گرفتیم؛ به علی رضایی معرفی شد.", "پویا شریفی", "۲ دی ۱۴۰۵"], ["question", "عکس کار را از کجا عوض کنم؟", "راهنمایی تلفنی شد.", "نگار فرهادی", "۱ دی ۱۴۰۵"]];
  const tabs = (cur) => `<nav class="adm-chips" aria-label="${A.nav[7]}">${[M.open, M.closed].map((t, i) => `<a href="#screens" ${i === cur ? 'aria-current="true"' : ""}>${t}</a>`).join("")}</nav>`;
  const messages = (closedTab = false) => shell(`/admin/messages${closedTab ? "?tab=closed" : ""}`, 7, `<h1>${A.nav[7]}</h1>${tabs(closedTab ? 1 : 0)}${closedTab
    ? table([W.kind, W.body, M.note, M.by, M.at], shut.map(([k, b, n, by, d]) => `<tr><td>${W.kinds[k]}</td><td>${b}</td><td>${n}</td><td>${by}</td><td>${d}</td></tr>`).join(""), [1, 2])
    : table([W.kind, W.body, W.phone, W.date, T.columns[3]], wishes.map(([k, b, ph, d], i) => `<tr><td>${W.kinds[k]}</td><td>${b}</td>
      <td>${ph ? `<bdi dir="ltr">${digits(ph)}</bdi>` : "—"}</td><td>${d}</td><td>${reply(`adm-m${i}`)}</td></tr>`).join(""), [1, 2, 4])}`);

  // CurationTables: occasions (slug, active, rename + switch + reorder), then works to feature or unfeature.
  const K = T.curation;
  const occ = [["yalda", "یلدا", true], ["nowruz", "نوروز", true], ["gift", "هدیه", true], ["mehregan", "مهرگان", false]];
  const featured = [["کاسه‌ی سفالی لعاب‌دار", "مریم احمدی", true], ["قوری مسی چکش‌خورده", "علی رضایی", true], ["گوشواره‌ی نقره‌ی دست‌ساز", "سارا نوری", false], ["رومیزی سوزن‌دوزی بلوچ", "فاطمه ریگی", false]];
  const occasions = () => shell("/admin/occasions", 8, page(A.nav[8], `
    <section class="adm-section"><h2>${K.occasions}</h2>${table([K.slug, K.active, K.name], occ.map(([slug, name, on]) => `<tr><td><code dir="ltr">${slug}</code></td><td>${on ? K.active : K.inactive}</td>
      <td><div class="adm-actions"><span class="adm-inline"><input class="adm-input" value="${name}" aria-label="${K.name} — ${slug}">${btn(K.save)}</span>${[on ? K.deactivate : K.activate, K.up, K.down].map(btn).join("")}</div></td></tr>`).join(""), [0, 2])}</section>
    <section class="adm-section"><h2>${K.works}</h2>${table([R.work, T.columns[0], T.columns[3]], featured.map(([w, n, on]) => `<tr><td>${w}</td><td>${n}</td><td>${btns([on ? K.unfeature : K.feature])}</td></tr>`).join(""), [2])}</section>`));

  window.DS.screensAdminTeam = { users, verifications, reports, messages, occasions };
})();
