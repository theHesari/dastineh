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
    spacesLabel: "نوع کار",
    artistVerse: "هنر چشمهٔ زاینده است و دولت پاینده",
    artistPoet: "سعدی، گلستان",
    startSelling: "فروش را شروع کنید",
  },
  strip: "تازه از کارگاه‌ها",
  seeWorks: "رفتن به فهرست کارها",
  empty: (term: string) => `برای «${term}» چیزی پیدا نکردیم. شاید این‌ها را بپسندید:`,
} as const;
