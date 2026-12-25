// F-19.R2–R3: only verses approved in BRAND-SPEC §4 (spelled as Ganjoor). Occasions without one have none.
export const occasions = {
  verses: {
    nowruz: { text: "برآمد باد صبح و بوی نوروز\nبه کام دوستان و بخت پیروز", poet: "سعدی، غزلیات" },
  } as Record<string, { text: string; poet: string } | undefined>,
  others: "مناسبت‌های دیگر",
  empty: "هنوز کاری برای این مناسبت نگذاشته‌اند.",
} as const;
