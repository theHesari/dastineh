import { copy } from "@/copy";
import { searchHref, type SearchParams } from "@/lib/searchHref";
import { Button } from "../Button/Button";

export function Pager({ params, page, pages }: { params: SearchParams; page: number; pages: number }) {
  if (pages <= 1) return null;
  return (
    <nav style={{ display: "flex", gap: "var(--s-3)", justifyContent: "center" }}>
      {page > 1 && <Button variant="text" href={searchHref(params, { page: String(page - 1) }, false)}>{copy.search.prev}</Button>}
      {page < pages && <Button variant="text" href={searchHref(params, { page: String(page + 1) }, false)}>{copy.search.next}</Button>}
    </nav>
  );
}
