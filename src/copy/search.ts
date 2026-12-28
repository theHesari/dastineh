import { toPersianDigits } from "@/lib/digits";

export const search = {
  title: "جست‌وجو",
  results: (n: number) => `${toPersianDigits(n)} کار`,
  noMatch: "کاری با این فیلترها پیدا نکردیم.",
  price: "قیمت (تومان)",
  priceMin: "از",
  priceMax: "تا",
  apply: "اعمال فیلترها",
  prev: "صفحه‌ی قبل",
  next: "صفحه‌ی بعد",
  pages: "صفحه‌های نتایج",
  pageOf: (p: number, n: number) => `صفحه‌ی ${toPersianDigits(p)} از ${toPersianDigits(n)}`,
} as const;
