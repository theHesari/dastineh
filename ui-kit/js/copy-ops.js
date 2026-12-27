/* Copy for plans, admin detail pages, team, activity log, closed messages/reports and list tools.
   The same keys and strings as src/copy/ops.ts — change both together. */
(function () {
  window.DS.copy.ops = {
    plan: {
      title: "طرح من",
      sub: "هزینه‌ی ماهانه و کارمزد هر فروش.",
      names: { studio: "استودیو", pro: "حرفه‌ای" },
      monthly: (n) => `${n} تومان در ماه`,
      commission: (pct) => `کارمزد ${pct} از هر فروش`,
      current: "طرح فعلی شما",
      switchTo: (name) => `تغییر به ${name}`,
      note: "طرح تازه از همین لحظه روی فروش‌های بعدی اعمال می‌شود؛ هزینه‌ی ماهانه به نسبت روزهای باقی‌مانده حساب می‌شود.",
      confirm: (name) => `طرح شما به ${name} تغییر کند؟`,
      confirmYes: "بله، تغییر کند",
      changed: (name) => `طرح شما به ${name} تغییر کرد.`,
    },
    income: { split: (commission, subscription) => `کارمزد ${commission} + اشتراک ${subscription}` },
    back: { orders: "همه‌ی سفارش‌ها", artists: "همه‌ی هنرمندان", users: "همه‌ی کاربران" },
    order: {
      title: (n) => `سفارش ${n}`,
      buyer: "خریدار", items: "اقلام", history: "تاریخچه",
      cols: { work: "کار", artist: "هنرمند", price: "قیمت (تومان)", qty: "تعداد", pct: "کارمزد", commission: "کارمزد (تومان)" },
      total: "جمع", postal: "کد پستی",
      by: (who) => `به دست ${who}`, system: "خریدار یا سامانه",
    },
    artist: {
      figures: { sales: "فروش (تومان)", commission: "کارمزد (تومان)", subscription: "اشتراک (تومان)", net: "خالص پرداختی به هنرمند (تومان)" },
      plans: "طرح‌ها", since: (d) => `از ${d}`, works: "کارها", orders: "سفارش‌های کارهای او",
      verification: "تأیید", none: "درخواست نداده", publicPage: "صفحه‌ی عمومی", user: "حساب کاربری",
    },
    user: { orders: "سفارش‌ها", noOrders: "هنوز سفارشی نداده.", artist: "صفحه‌ی هنرمند در مدیریت", addTeam: "افزودن به تیم", removeTeam: "برداشتن از تیم", you: "این حساب شماست." },
    team: {
      title: "تیم", members: "اعضای تیم", since: "تاریخ عضویت", add: "افزودن عضو تیم", phone: "شماره‌ی موبایل",
      phoneHint: "باید دست‌کم یک بار وارد دستینه شده باشد.", submit: "افزودن", remove: "برداشتن از تیم",
    },
    log: {
      title: "گزارش فعالیت", cols: { who: "انجام‌دهنده", what: "اقدام", target: "مورد", at: "زمان" }, all: "همه", filter: "نوع فعالیت",
      kinds: { order: "سفارش‌ها", work: "کارها", verification: "تأیید", report: "گزارش‌ها", message: "پیام‌ها", occasion: "مناسبت‌ها", team: "تیم", plan: "طرح‌ها" },
      actions: {
        paid: "ثبت پرداخت", shipped: "ثبت ارسال", delivered: "ثبت تحویل", returned: "ثبت مرجوعی", cancelled: "لغو سفارش",
        hide: "پنهان کردن", show: "نمایش دوباره", feature: "پیشنهاد کردن", unfeature: "حذف از پیشنهادها",
        reviewing: "دریافت نمونه", approved: "تأیید", declined: "رد", dismissed: "بستن گزارش", hidden: "پنهان کردن کار", reopened: "بازگشایی گزارش",
        closed: "بستن پیام", renamed: "تغییر نام", activated: "فعال کردن", deactivated: "غیرفعال کردن", moved: "جابه‌جایی",
        added: "افزودن به تیم", removed: "برداشتن از تیم", studio: "تغییر به استودیو", pro: "تغییر به حرفه‌ای",
      },
      system: "سامانه",
    },
    messages: { open: "باز", closed: "بسته‌شده", reply: "یادداشت پاسخ (مثلاً نتیجه‌ی تماس)", close: "ثبت و بستن", note: "یادداشت", by: "بسته‌شده به دست", at: "تاریخ بستن" },
    reports: { resolved: "گزارش‌های بسته‌شده", resolution: { dismissed: "بسته شد", hidden: "کار پنهان شد" }, reopen: "بازگشایی", by: "به دست", count: "تعداد" },
    exports: { orders: "خروجی CSV", sales: "خروجی CSV فروش هنرمندان", works: "خروجی CSV", users: "خروجی CSV" },
    pager: { prev: "صفحه‌ی قبل", next: "صفحه‌ی بعد", of: (p, n) => `صفحه‌ی ${p} از ${n}`, label: "صفحه‌ها" },
  };
})();
