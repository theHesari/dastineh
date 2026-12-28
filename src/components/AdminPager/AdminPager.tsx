import Link from "next/link";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { Icon } from "../Icon/Icon";

const link = [
  "inline-flex min-h-11 items-center gap-1 text-(length:--text-small) font-semibold text-ink no-underline",
  "underline-offset-[6px] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
].join(" ");

// F-21.R7: long admin lists come in pages of 100: previous, "page p of n", next. Nothing when one page is enough.
export function AdminPager({ base, page, pages, extra = "" }: { base: string; page: number; pages: number; extra?: string }) {
  if (pages <= 1) return null;
  const p = copy.ops.pager;
  const href = (n: number) => `${base}?page=${n}${extra}`;
  return (
    <nav className="flex items-center justify-between gap-4" aria-label={p.label}>
      {page > 1 ? <Link className={link} href={href(page - 1)}>{p.prev}</Link> : <span />}
      <span className="text-(length:--text-small) text-stone">{p.of(toPersianDigits(page), toPersianDigits(pages))}</span>
      {page < pages ? <Link className={link} href={href(page + 1)}>{p.next}<Icon name="arrow" size={16} /></Link> : <span />}
    </nav>
  );
}
