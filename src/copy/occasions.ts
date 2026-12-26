// F-19.R2–R3: every occasion has a verse approved in BRAND-SPEC §4, spelled exactly as Ganjoor.
export const occasions = {
  verses: {
    yalda: { text: "دوش وقتِ سَحَر، از غُصّه نجاتم دادند\nواندر آن ظلمتِ شب، آبِ حیاتم دادند", poet: "حافظ، غزلیات" },
    nowruz: { text: "برآمد باد صبح و بوی نوروز\nبه کام دوستان و بخت پیروز", poet: "سعدی، غزلیات" },
    gift: { text: "به چه کار آیدت ز گل طبقی؟\nاز گلستان من بِبَر ورقی", poet: "سعدی، گلستان" },
  } as Record<string, { text: string; poet: string } | undefined>,
  others: "مناسبت‌های دیگر",
  empty: "هنوز کاری برای این مناسبت نیست.",
} as const;
