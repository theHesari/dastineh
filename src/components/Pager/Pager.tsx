import { copy } from "@/copy";
import { searchHref, type SearchParams } from "@/lib/searchHref";
import { Button } from "../Button/Button";
import { inPlace } from "../LinkChips/LinkChips";

type Props = { params: SearchParams; page: number; pages: number; onNavigate?: (href: string) => void };

export function Pager({ params, page, pages, onNavigate }: Props) {
  if (pages <= 1) return null;
  return (
    <nav aria-label={copy.search.title} style={{ display: "flex", gap: "var(--s-3)", justifyContent: "center" }}>
      {page > 1 && <Button variant="ghost" href={searchHref(params, { page: String(page - 1) }, false)} onClick={inPlace(onNavigate)}>{copy.search.prev}</Button>}
      {page < pages && <Button variant="ghost" icon="arrow" href={searchHref(params, { page: String(page + 1) }, false)} onClick={inPlace(onNavigate)}>{copy.search.next}</Button>}
    </nav>
  );
}
