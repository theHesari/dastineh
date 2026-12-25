export const cart = {
  title: "سبد خرید",
  empty: "سبد خریدتان خالی است.",
  browse: "دیدن کارها",
  total: "جمع کل",
  quantity: "تعداد",
  more: (title: string) => `یکی بیشتر: ${title}`,
  less: (title: string) => `یکی کمتر: ${title}`,
  remove: "حذف",
  removeLabel: (title: string) => `حذف: ${title}`,
  continue: "ادامه‌ی خرید",
  unavailable: "یکی از کارهای سبدتان دیگر در دسترس نیست و از سبد برداشته شد.",
} as const;
