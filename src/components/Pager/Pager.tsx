import { copy } from "@/copy";
import { searchHref, type SearchParams } from "@/lib/searchHref";
import { Button } from "../Button/Button";
import { inPlace } from "../LinkChips/LinkChips";
import styles from "./Pager.module.css";

type Props = { params: SearchParams; page: number; pages: number; onNavigate?: (href: string) => void };

export function Pager({ params, page, pages, onNavigate }: Props) {
  if (pages <= 1) return null;
  const s = copy.search;
  return (
    <nav aria-label={s.pages} className={styles.pager}>
      <span>{page > 1 && <Button variant="text" href={searchHref(params, { page: String(page - 1) }, false)} onClick={inPlace(onNavigate)}>{s.prev}</Button>}</span>
      <span className={styles.where}>{s.pageOf(page, pages)}</span>
      <span className={styles.next}>{page < pages && <Button variant="text" icon="arrow" href={searchHref(params, { page: String(page + 1) }, false)} onClick={inPlace(onNavigate)}>{s.next}</Button>}</span>
    </nav>
  );
}
