import { common } from "./common";

// F-21: the admin app (port 3001, team accounts only). Strings reviewed with the kit draft «مدیریت».
export const admin = {
  brand: "دستینه · مدیریت",
  nav: {
    overview: "نمای کلی", orders: "سفارش‌ها", artists: "هنرمندان", works: "کارها", users: "کاربران",
    verifications: "درخواست‌های تأیید", reports: "گزارش‌ها", messages: "پیام‌ها", occasions: "مناسبت‌ها و پیشنهادها",
    team: "تیم", log: "گزارش فعالیت",
  },
  navLabel: "بخش‌های مدیریت",
  periods: { 7: "۷ روز", 30: "۳۰ روز", all: "همه" },
  periodLabel: "بازه‌ی زمانی",
  figures: {
    users: "کاربران", newUsers: (n: string) => `${n} نفر تازه در این بازه`,
    artists: "هنرمندان", verified: (n: string) => `${n} تأییدشده`,
    works: "کارهای منتشرشده", hidden: (n: string) => `${n} پنهان`,
    orders: "سفارش‌ها", awaiting: (n: string) => `${n} در انتظار پرداخت`,
    sales: "ارزش فروش (تومان)", salesNote: "پرداخت‌شده، بدون احتساب مرجوعی‌ها",
    income: "درآمد دستینه (تومان)", incomeNote: "کارمزد فروش‌ها",
  },
  todo: {
    title: "نیاز به اقدام",
    verifications: "درخواست تأیید در انتظار بررسی",
    reports: "کار گزارش‌شده",
    messages: "پیام خریدار یا هنرمند",
    go: "بررسی",
  },
  growth: "رشد هفتگی",
  growthSeries: { users: "کاربران تازه", works: "کارهای تازه", orders: "سفارش‌ها" },
  activity: "آخرین رویدادها",
  events: {
    user: "ثبت‌نام کرد",
    work: (t: string) => `کار تازه منتشر کرد: ${t}`,
    order: (t: string) => `سفارش ثبت کرد: ${t} تومان`,
    report: (t: string) => `گزارشی برای «${t}» ثبت شد`,
  },
  orders: {
    cols: { id: "شماره", buyer: "خریدار", city: "شهر", items: "تعداد", total: "مبلغ (تومان)", status: "وضعیت", date: "تاریخ" },
    status: common.orderStatus,
    move: { paid: "ثبت پرداخت", cancelled: "لغو سفارش", shipped: "ثبت ارسال", delivered: "ثبت تحویل", returned: "ثبت مرجوعی" },
    confirm: {
      paid: (n: string) => `پرداخت سفارش ${n} دریافت شده است؟`,
      cancelled: (n: string) => `سفارش ${n} لغو شود؟ این تصمیم برگشت‌پذیر نیست.`,
      returned: (n: string) => `سفارش ${n} به‌عنوان مرجوعی ثبت شود؟ این تصمیم برگشت‌پذیر نیست.`,
      yes: "بله، ثبت شود",
    },
    moved: (n: string, s: string) => `سفارش ${n}: ${s}`,
    stale: "این سفارش در این میان تغییر کرده بود؛ فهرست به‌روز شد.",
    empty: "هنوز سفارشی ثبت نشده. وقتی خریدار «پرداخت» را بزند، سفارش با وضعیت «در انتظار پرداخت» اینجا نمایش داده می‌شود.",
  },
  artists: { cols: { name: "هنرمند", craft: "رشته", city: "شهر", verified: "تأییدشده", plan: "طرح", works: "کارها", sold: "فروش (تومان)" }, plan: { studio: "استودیو", pro: "حرفه‌ای" }, open: "صفحه‌ی هنرمند" },
  works: { cols: { title: "کار", artist: "هنرمند", price: "قیمت (تومان)", stock: "موجودی", status: "وضعیت" }, status: { public: "منتشرشده", hidden: "پنهان", featured: "پیشنهادی" }, hide: "پنهان کردن", show: "نمایش دوباره", feature: "پیشنهاد کردن", unfeature: "حذف از پیشنهادها" },
  users: { cols: { name: "نام", phone: "موبایل", role: "نقش", orders: "سفارش‌ها", joined: "تاریخ عضویت" }, role: { team: "تیم دستینه", artist: "هنرمند", buyer: "خریدار" } },
  search: "جست‌وجو",
  empty: "موردی یافت نشد.",
  signOut: "خروج",
} as const;
