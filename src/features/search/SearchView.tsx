"use client";
import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { FilterBar } from "@/components/FilterBar/FilterBar";
import { LinkChips } from "@/components/LinkChips/LinkChips";
import { ProductList } from "@/components/ProductList/ProductList";
import { SearchBar } from "@/components/SearchBar/SearchBar";
import { copy } from "@/copy";
import { searchHref, type SearchParams } from "@/lib/searchHref";
import { cleanSearchParams } from "@/lib/searchParams";
import type { Term } from "@/types/listing";
import { loadSearch } from "./actions";
import styles from "./SearchView.module.css";

type Result = Awaited<ReturnType<typeof loadSearch>>;
type Props = { initial: Result; initialParams: SearchParams; occasions: Term[]; categories: Term[] };

const key = (p: SearchParams) => new URLSearchParams(p as Record<string, string>).toString();

// F-05.R15: filters and search change the URL with history.pushState (Next keeps useSearchParams in sync)
// and fetch results with TanStack Query; the page never navigates or reloads, the old results stay until the new arrive.
export function SearchView({ initial, initialParams, occasions, categories }: Props) {
  const params = cleanSearchParams(Object.fromEntries(useSearchParams()));
  const k = key(params);
  // F-05.R16: pages of results append under «کارهای بیشتر»; a filter change starts again from the first page.
  const { data, isPlaceholderData, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ["search", k],
    queryFn: ({ pageParam }) => loadSearch({ ...params, page: String(pageParam) }),
    initialPageParam: 1,
    getNextPageParam: (last) => (last.page < last.pages ? last.page + 1 : undefined),
    initialData: k === key(initialParams) ? { pages: [initial], pageParams: [1] } : undefined,
    placeholderData: keepPreviousData,
  });
  const first = data?.pages[0] ?? initial;
  const works = data?.pages.flatMap((p) => p.works) ?? initial.works;
  const go = (href: string) => window.history.pushState(null, "", href);
  const suggestions = occasions.map((o) => ({ name: o.name, href: searchHref({}, { occasion: o.slug }) }));
  return (
    <>
      <SearchBar key={params.q ?? ""} id="search-q" defaultValue={params.q} onSearch={(q) => go(searchHref(params, { q }, false))} />
      <FilterBar params={params} occasions={occasions} categories={categories} onNavigate={go} />
      <div className={styles.results} aria-busy={isPlaceholderData} data-pending={isPlaceholderData || undefined}>
        {works.length ? (
          <>
            <p aria-live="polite" className="caption">{copy.search.results(first.total)}</p>
            <ProductList key={k} works={works} hasMoreRemote={hasNextPage} loading={isFetchingNextPage} onLoadMore={() => fetchNextPage()} />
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
