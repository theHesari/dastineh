"use client";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { FilterBar } from "@/components/FilterBar/FilterBar";
import { LinkChips } from "@/components/LinkChips/LinkChips";
import { Pager } from "@/components/Pager/Pager";
import { ResultsGrid } from "@/components/ResultsGrid/ResultsGrid";
import { SearchBar } from "@/components/SearchBar/SearchBar";
import { copy } from "@/copy";
import { searchHref, type SearchParams } from "@/lib/searchHref";
import { cleanSearchParams } from "@/lib/searchParams";
import type { Term } from "@/types/listing";
import { loadSearch } from "./actions";

type Result = Awaited<ReturnType<typeof loadSearch>>;
type Props = { initial: Result; initialParams: SearchParams; occasions: Term[]; categories: Term[] };

// The count over a sand hairline; with no results the empty state brings its own lines, so the (still announced) count draws none.
const count = "caption mb-6 max-w-none border-b border-sand pt-8 pb-4 max-sm:pt-6 empty:mb-0 empty:border-b-0 empty:pb-0";

const key = (p: SearchParams) => new URLSearchParams(p as Record<string, string>).toString();

// F-05.R15: filters, search and paging change the URL with history.pushState (Next keeps useSearchParams in sync)
// and fetch results with TanStack Query; the page never navigates or reloads, the old results stay until the new arrive.
export function SearchView({ initial, initialParams, occasions, categories }: Props) {
  const params = cleanSearchParams(Object.fromEntries(useSearchParams()));
  const { data = initial, isPlaceholderData } = useQuery({
    queryKey: ["search", key(params)],
    queryFn: () => loadSearch(params),
    initialData: key(params) === key(initialParams) ? initial : undefined,
    placeholderData: keepPreviousData,
  });
  const go = (href: string) => window.history.pushState(null, "", href);
  const suggestions = occasions.map((o) => ({ name: o.name, href: searchHref({}, { occasion: o.slug }) }));
  return (
    <>
      <div className="max-w-[calc(50%+var(--gutter)/2)] pt-4 max-md:max-w-none">
        <SearchBar key={params.q ?? ""} id="search-q" primary={false} action="/search" keep={{ occasion: params.occasion, category: params.category, min: params.min, max: params.max }} defaultValue={params.q} clearable onSearch={(q) => go(searchHref(params, { q }, false))} />
      </div>
      <div className="pt-6"><FilterBar params={params} occasions={occasions} categories={categories} onNavigate={go} /></div>
      <p aria-live="polite" className={count}>{data.works.length ? copy.search.results(data.total) : ""}</p>
      <div className="grid w-full gap-8 transition-opacity duration-(--t-quick) ease-[ease] data-pending:opacity-55" aria-busy={isPlaceholderData} data-pending={isPlaceholderData || undefined}>
        {data.works.length ? (
          <>
            <ResultsGrid works={data.works} />
            <Pager params={params} page={data.page} pages={data.pages} onNavigate={go} />
          </>
        ) : (
          <EmptyState
            text={params.q ? copy.home.empty(params.q) : copy.search.noMatch}
            actions={<LinkChips id="f-suggest" label={copy.home.hero.occasionsLabel} chips={suggestions} onNavigate={go} />}
          />
        )}
      </div>
    </>
  );
}
