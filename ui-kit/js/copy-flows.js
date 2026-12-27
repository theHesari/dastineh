/* Copy for search, sign-in, report, the new-address form and verification — the same strings as src/copy
   (search, auth, report, checkout, verification, occasions, common). Frame labels are the kit's own. */
(function () {
  const fa = (n) => new Intl.NumberFormat("fa-IR", { useGrouping: false }).format(n);
  window.DS.copy.flows = {
    labels: {
      search: "جست‌وجو · /search · صفحه‌ی ۲ · دسکتاپ", searchEmpty: "جست‌وجو · /search · بدون نتیجه · موبایل",
      signPhone: "ورود · /sign-in · شماره · موبایل", signCode: "ورود · /sign-in · کد · موبایل",
      signName: "ورود · /sign-in · شماره‌ی تازه · موبایل", signError: "ورود · /sign-in · خطا · موبایل",
      checkoutAdd: "تحویل و پرداخت · /checkout · نشانی تازه", workReport: "صفحه‌ی کار · /works/[id] · فرم گزارش · موبایل",
      artistEmpty: "صفحه‌ی هنرمند · /artists/[id] · بدون کار · موبایل", occasionEmpty: "مناسبت · /occasions/nowruz · بدون کار · موبایل",
    },
    search: {
      title: "جست‌وجو", results: (n) => `${fa(n)} کار`, noMatch: "کاری با این فیلترها پیدا نکردیم.",
      price: "قیمت (تومان)", priceMin: "از", priceMax: "تا", apply: "اعمال فیلترها", prev: "صفحه‌ی قبل", next: "صفحه‌ی بعد",
    },
    auth: {
      title: "ورود", phone: "شماره‌ی موبایل", phonePlaceholder: "۰۹۱۲۳۴۵۶۷۸۹", sendCode: "دریافت کد", code: "کد تأیید",
      codePrompt: "کد تأیید را وارد کنید.", devCode: (code) => `حالت آزمایشی: کد شما ${code} است.`, name: "نام شما",
      welcome: "کد تأیید شد. این اولین ورود شماست. برای ساختن حساب، نامتان را بنویسید.",
      createAccount: "ساختن حساب", confirm: "ورود", changePhone: "تغییر شماره", resend: "دریافت کد تازه",
      errors: { rate: "چند بار پشت سر هم کد خواستید. چند دقیقه‌ی دیگر دوباره امتحان کنید.", wrong: "کد درست نیست. دوباره وارد کنید." },
    },
    report: {
      link: "این کار دست‌ساز نیست؟ گزارش بدهید", legend: "چه چیزی درست نیست؟", send: "فرستادن گزارش",
      reasons: ["کار کارخانه‌ای است، نه دست‌ساز", "از جای دیگری خریده شده و دوباره فروخته می‌شود", "عکس یا توضیحش گمراه‌کننده است"],
    },
    address: {
      cancel: "انصراف", save: "ذخیره‌ی نشانی", recipient: "نام گیرنده", phone: "شماره‌ی موبایل گیرنده", province: "استان",
      provincePh: "استان را انتخاب کنید", city: "شهر", street: "نشانی کامل", streetPh: "خیابان، کوچه، پلاک، واحد",
      postalCode: "کد پستی", postalHint: "۱۰ رقم، بدون خط تیره",
      provinces: ["آذربایجان شرقی", "اصفهان", "البرز", "تهران", "فارس", "گیلان", "یزد"],
    },
    verification: {
      title: "دست‌ساز تأییدشده", reasonBy: (r) => `تیم دستینه: ${r}`, request: "درخواست تأیید", again: "درخواست دوباره",
      intro: "اگر بخواهید، پیک دستینه نمونه‌ای از کارتان را می‌برد و بعد از بررسی تیم دستینه به شما برمی‌گرداند.",
      status: { requested: "در انتظار دریافت نمونه", declined: "تأیید نشد" },
      sampleReason: "نمونه‌ی رسیده با عکس‌های کار یکی نبود.",
    },
    occasions: { others: "مناسبت‌های دیگر", empty: "هنوز کاری برای این مناسبت نیست." },
    artist: { works: (name) => `کارهای ${name}`, noWorks: (name) => `${name} هنوز کاری منتشر نکرده است.`, browseAll: "دیدن همه‌ی کارها" },
    states: { verification: "وضعیت تأیید · /dashboard", skeleton: "در حال باز شدن صفحه‌ی کار (WorkDetailSkeleton)", withPhoto: "با عکسِ کارت", noPhoto: "بی‌عکس" },
  };
})();
