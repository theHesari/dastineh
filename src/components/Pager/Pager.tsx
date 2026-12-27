import { copy } from "@/copy";
import { searchHref, type SearchParams } from "@/lib/searchHref";
import { Pagination, PaginationContent, PaginationItem } from "@/components/ui/pagination";
import { Button } from "../Button/Button";
import { inPlace } from "../LinkChips/LinkChips";

type Props = { params: SearchParams; page: number; pages: number; onNavigate?: (href: string) => void };

// Earlier at the start, later at the end, where we are in between; one hairline above (DESIGN-SYSTEM §5).
// Built on ui/pagination; the two ends are our text buttons, so next/link keeps navigation client-side.
export function Pager({ params, page, pages, onNavigate }: Props) {
  if (pages <= 1) return null;
  const s = copy.search;
  return (
    <Pagination aria-label={s.pages} className="block border-t border-sand pt-6">
      <PaginationContent className="grid grid-cols-[1fr_auto_1fr] gap-4">
        <PaginationItem>{page > 1 && <Button variant="text" href={searchHref(params, { page: String(page - 1) }, false)} onClick={inPlace(onNavigate)}>{s.prev}</Button>}</PaginationItem>
        <PaginationItem className="text-caption leading-[1.6] text-stone">{s.pageOf(page, pages)}</PaginationItem>
        <PaginationItem className="justify-self-end">{page < pages && <Button variant="text" icon="arrow" href={searchHref(params, { page: String(page + 1) }, false)} onClick={inPlace(onNavigate)}>{s.next}</Button>}</PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
