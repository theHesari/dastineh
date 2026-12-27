/* Admin people pages: /admin/users/[id] (src/features/admin/UserOpsView), /admin/team and /admin/log. Sample rows. */
(function () {
  const { copy: C, screensAdmin: S, screensAdminDetail: D, screensAccount: K } = window.DS;
  const A = C.admin, O = C.ops;
  const digits = (s) => s.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  const { shell, pill } = S;
  const U2 = O.user, T = O.team, L = O.log;
  const phone = (p) => `<bdi dir="ltr">${digits(p)}</bdi>`;

  // UserOpsView: name, mobile · joined; the role pill, the artist link, add to / remove from the team (on your own
  // page «این حساب شماست.» instead); their orders as the OrderList (no titles here).
  const userDetail = () => shell("/admin/users/4", 4, `${D.back(O.back.users)}
    ${D.head("مریم احمدی", `${pill(A.role.artist)}${D.link(U2.artist)}<button type="button" class="btn btn--outline">${U2.addTeam}</button>`,
      `${phone("09181112233")} · ۲۰ آذر ۱۴۰۵`)}
    ${D.sec(U2.orders, K.orderList([[1003, "۱ دی ۱۴۰۵", [], 450000, "delivered"]]))}`);

  // app/admin/team: members (name → their user page, mobile, since, remove — never yourself); add by mobile.
  const members = [["پویا شریفی", "09120001122", "۱ آذر ۱۴۰۵", true], ["نگار فرهادی", "09124445566", "۲۵ آذر ۱۴۰۵", false]];
  const team = () => shell("/admin/team", 9, `<h1>${T.title}</h1>
    ${D.sec(T.members, D.plain([A.userCols[0], A.userCols[1], T.since, A.team.columns[3]], members.map(([n, p, d, me]) => `<tr><td><a href="#screens">${n}</a></td><td>${phone(p)}</td>
      <td class="adm-muted">${d}</td><td>${me ? `<span class="adm-muted">${U2.you}</span>` : `<button type="button" class="btn btn--text">${T.remove}</button>`}</td></tr>`).join("")))}
    ${D.sec(T.add, `<form class="adm-inline-form" onsubmit="event.preventDefault()"><div class="field"><label for="adm-team-phone">${T.phone}</label>
        <input class="input" id="adm-team-phone" type="tel" dir="ltr" inputmode="tel" autocomplete="off"><span class="hint">${T.phoneHint}</span></div>
        <button type="submit" class="btn btn--outline">${T.submit}</button></form>`)}`);

  // app/admin/log: «همه» then one chip per kind; who | what | kind: target | when; newest first; AdminPager.
  const rows = [["پویا شریفی", "paid", "order", "۱۵", "۵ دی ۱۴۰۵، ۲۰:۳۰"], ["نگار فرهادی", "approved", "verification", "مریم احمدی", "۲ دی ۱۴۰۵، ۱۴:۰۰"],
    ["نگار فرهادی", "closed", "message", "عکس کار را از کجا عوض کنم؟", "۱ دی ۱۴۰۵، ۱۸:۳۰"], ["علی رضایی", "pro", "plan", "علی رضایی", "۱ دی ۱۴۰۵، ۹:۱۲"],
    ["پویا شریفی", "hidden", "report", "کاسه‌ی چینی گل‌سرخی", "۲۹ آذر ۱۴۰۵، ۱۱:۴۰"], ["پویا شریفی", "added", "team", "نگار فرهادی", "۲۵ آذر ۱۴۰۵، ۱۰:۰۰"],
    [null, "activated", "occasion", "یلدا", "۲۰ آذر ۱۴۰۵، ۸:۴۵"]];
  const chips = `<nav class="adm-chips" aria-label="${L.filter}"><a href="#screens" aria-current="true">${L.all}</a>${Object.values(L.kinds).map((k) => `<a href="#screens">${k}</a>`).join("")}</nav>`;
  const log = () => shell("/admin/log", 10, `<h1>${L.title}</h1>${chips}
    ${D.plain(Object.values(L.cols), rows.map(([w, a, k, on, d]) => `<tr><td>${w ?? L.system}</td><td>${L.actions[a]}</td><td>${L.kinds[k]}: ${on}</td><td class="adm-muted">${digits(d)}</td></tr>`).join(""))}
    ${S.pager(1, 12)}`);

  window.DS.screensAdminPeople = { userDetail, team, log };
})();
