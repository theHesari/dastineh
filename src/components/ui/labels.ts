import { copy } from "@/copy";

// Screen-reader labels the shadcn parts need. New strings (not yet in src/copy) still need a translation-quality review.
export const uiLabels = {
  close: "بستن",
  previous: "قبلی",
  next: "بعدی",
  more: "بیشتر",
  pagePrev: copy.search.prev,
  pageNext: copy.search.next,
  pages: copy.ops.pager.label,
  morePages: "صفحه‌های دیگر",
  breadcrumb: copy.common.breadcrumb,
  carousel: "ردیف کارها",
  slide: "کار",
} as const;
