export const home = {
  chooser: {
    buyerDoor: "کارها را ببینید",
    artistDoor: "فروش را شروع کنید",
  },
  switchToSell: "هنرمند هستید؟ فروش در دستینه",
  hero: {
    title: "دستینه، کار دست، با امضای سازنده‌اش",
    buyerVerse: "دست از طلب ندارم تا کامِ من برآید",
    buyerPoet: "حافظ",
    searchPlaceholder: "دنبال چه می‌گردید؟ مثلاً کاسه‌ی سفالی",
    search: "جست‌وجو",
    occasionsLabel: "مناسبت‌ها",
    occasions: ["یلدا", "نوروز", "هدیه"],
    spacesLabel: "نوع کار",
    spaces: ["دکور خانه", "زیورآلات", "ظرف و آشپزخانه"],
    artistVerse: "هنر چشمهٔ زاینده است و دولت پاینده",
    artistPoet: "سعدی، گلستان",
    steps: ["صفحه‌تان را بسازید", "کارتان را بگذارید", "سفارش‌ها را همین‌جا بگیرید"],
    startSelling: "فروش را شروع کنید",
  },
  strip: "تازه از کارگاه‌ها",
  empty: (term: string) => `برای «${term}» چیزی پیدا نکردیم. شاید این‌ها را بپسندید:`,
} as const;
