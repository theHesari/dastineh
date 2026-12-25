export const verification = {
  title: "دست‌ساز تأییدشده",
  reasonBy: (reason: string) => `تیم دستینه: ${reason}`,
  intro: "اگر بخواهید، پیک دستینه نمونه‌ای از کارتان را می‌برد و بعد از بررسی تیم دستینه به شما برمی‌گرداند.",
  request: "درخواست تأیید",
  again: "درخواست دوباره",
  status: {
    requested: "در انتظار دریافت نمونه",
    reviewing: "در حال بررسی",
    approved: "تأیید شد",
    declined: "تأیید نشد",
  },
} as const;
