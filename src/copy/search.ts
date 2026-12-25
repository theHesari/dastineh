import { toPersianDigits } from "@/lib/digits";

export const search = {
  title: "جستجو",
  results: (n: number) => `${toPersianDigits(n)} کار`,
  noMatch: "کاری با این فیلترها پیدا نکردیم.",
  price: "قیمت (تومان)",
  priceMin: "از",
  priceMax: "تا",
  apply: "اعمال",
  prev: "صفحه‌ی قبل",
  next: "صفحه‌ی بعد",
} as const;
