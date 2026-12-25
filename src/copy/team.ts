export const team = {
  title: "تیم دستینه",
  nav: { verifications: "درخواست‌های تأیید", reports: "گزارش‌ها", occasions: "مناسبت‌ها و پیشنهادها" },
  columns: { artist: "هنرمند", status: "وضعیت", updated: "آخرین تغییر", actions: "اقدام" },
  sort: "مرتب‌سازی",
  verify: {
    received: "نمونه رسید",
    approve: "تأیید",
    decline: "تأیید نشود",
    withdraw: "لغو تأیید",
    reason: "دلیل (برای هنرمند)",
  },
  reports: {
    open: "گزارش‌های باز",
    hidden: "کارهای پنهان",
    work: "کار",
    reasons: "دلیل‌ها",
    count: "تعداد",
    dismiss: "بستن گزارش",
    hide: "پنهان کردن کار",
    unhide: "نمایش دوباره",
  },
  empty: "موردی نیست.",
} as const;
