import { common } from "./common";
import { ops } from "./ops";
import { search } from "./search";

// Screen-reader labels of the shared shadcn parts (src/components/ui) and the product row. Reviewed 2026-12-28:
// the row's arrows name what moves («کار قبلی»), since a screen reader hears the button alone.
export const ui = {
  close: "بستن",
  previous: "کار قبلی",
  next: "کار بعدی",
  more: "گزینه‌های بیشتر",
  pagePrev: search.prev,
  pageNext: search.next,
  pages: ops.pager.label,
  morePages: "صفحه‌های دیگر",
  breadcrumb: common.breadcrumb,
  carousel: "ردیف کارها",
  slide: "کار",
} as const;
