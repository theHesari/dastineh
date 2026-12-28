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
    searchPlaceholder: "دنبال چه می‌گردید؟", // BRAND-SPEC §3; no example, so phones never cut it off
    search: "جست‌وجو",
    occasionsLabel: "مناسبت‌ها",
    spacesLabel: "نوع کار",
    artistVerse: "هنر چشمهٔ زاینده است و دولت پاینده",
    artistPoet: "سعدی، گلستان",
    startSelling: "فروش را شروع کنید",
  },
  strip: "تازه از کارگاه‌ها",
  // F-02.R9–R14: the sections below the hero on /shop (title in the margin, a line under it, "see more").
  hands: (name: string, craft: string, city: string) => `دستانِ ${name}${craft ? `، ${craft}` : ""}${city ? `، ${city}` : ""}`,
  more: "بیشتر ببینید",
  fullStory: "داستان کامل",
  sections: {
    fresh: "کارهایی که تازه رسیده‌اند.",
    occasions: "برای مناسبت‌ها",
    occasionsSub: "برای یلدا، نوروز و هر هدیه‌ای.",
    categories: "بر اساس نوع کار",
    categoriesSub: "از ظرف تا زیور.",
    works: "کار",
    maker: "آشنایی با هنرمند",
    makerSub: "پشت هر کار، دستی هست.",
    sellTitle: "هنرمند هستید؟",
    sellBody: "کارتان را با امضای خودتان در دستینه بفروشید. برای دیده‌شدن، تبلیغ پولی لازم نیست و گرفتن و رساندن بسته هم با ماست.",
  },
  empty: (term: string) => `برای «${term}» چیزی پیدا نکردیم. شاید این‌ها را بپسندید:`,
} as const;
