export const common = {
  name: "دستینه",
  brandLine: "کار دست، با امضای سازنده‌اش",
  toman: "تومان",
  nav: { cart: "سبد خرید", signIn: "ورود", account: "حساب من", search: "جست‌وجو", sections: "بخش‌های دستینه" },
  // Header section links (DESIGN-SYSTEM §6): buyers get the categories and «مناسبت‌ها»; artists the parts of /sell.
  sections: { occasions: "مناسبت‌ها", process: "روند فروش", plans: "طرح‌ها", questions: "پرسش‌های رایج" },
  breadcrumb: "مسیر صفحه",
  home: "خانه",
  footer: { shop: "خرید", sell: "فروش", terms: "طرح‌ها و قوانین", allWorks: "همه‌ی کارها", base: "© ۱۴۰۵ دستینه" },
  badge: "دست‌ساز تأییدشده",
  badgeNote: "تیم دستینه نمونه‌ی کار این هنرمند را بررسی و دست‌ساز بودنش را تأیید کرده.",
  error: {
    title: "مشکلی پیش آمد",
    body: "این صفحه باز نشد. دوباره امتحان کنید یا به صفحه‌ی اصلی برگردید.",
  },
  notFound: {
    title: "این صفحه پیدا نشد",
    body: "شاید نشانی را اشتباه نوشته‌اید یا این صفحه هنوز ساخته نشده.",
    home: "بازگشت به صفحه‌ی اصلی",
  },
  listSeparator: "، ",
  metaSeparator: " · ", // between a maker's name, craft and city — never beside digits (reads as Persian zero)
  artist: { works: (name: string) => `کارهای ${name}`, noWorks: (name: string) => `${name} هنوز کاری منتشر نکرده است.`, browseAll: "دیدن همه‌ی کارها" },
  cart: { added: "به سبد اضافه شد.", view: "دیدن سبد", inBasket: (n: string) => `${n} عدد از این کار در سبد شماست.`, soldOut: "فعلاً موجود نیست", allInBasket: "همه‌ی موجودی در سبد شماست" },
  feedback: { cancel: "انصراف", close: "بستن پیام", region: "پیام‌ها" },
  work: { maker: "هنرمند", category: "نوع کار", materials: "جنس", dimensions: "اندازه", occasions: "مناسبت" },
  // Order statuses, the same words for buyers («حساب من») and the team (admin).
  orderStatus: { awaiting_payment: "در انتظار پرداخت", paid: "پرداخت‌شده", shipped: "ارسال‌شده", delivered: "تحویل‌شده", cancelled: "لغوشده", returned: "مرجوع‌شده" },
  buttons: { addToCart: "افزودن به سبد", publish: "انتشار", details: "جزئیات بیشتر" },
} as const;
