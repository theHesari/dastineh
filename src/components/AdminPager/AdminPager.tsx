import Link from "next/link";
import { copy } from "@/copy";
import { toPersianDigits } from "@/lib/digits";
import { Icon } from "../Icon/Icon";
import styles from "./AdminPager.module.css";

// F-21.R7: long admin lists come in pages of 100: previous, "page p of n", next. Nothing when one page is enough.
export function AdminPager({ base, page, pages, extra = "" }: { base: string; page: number; pages: number; extra?: string }) {
  if (pages <= 1) return null;
  const p = copy.ops.pager;
  const href = (n: number) => `${base}?page=${n}${extra}`;
  return (
    <nav className={styles.pager} aria-label={p.label}>
      {page > 1 ? <Link href={href(page - 1)}>{p.prev}</Link> : <span />}
      <span className={styles.of}>{p.of(toPersianDigits(page), toPersianDigits(pages))}</span>
      {page < pages ? <Link href={href(page + 1)}>{p.next}<Icon name="arrow" size={16} /></Link> : <span />}
    </nav>
  );
}
