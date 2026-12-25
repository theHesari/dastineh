import { listCategories, listOccasions } from "@/api/taxonomy";
import { searchWorks } from "@/api/works";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { FilterBar } from "@/components/FilterBar/FilterBar";
import { LinkChips } from "@/components/LinkChips/LinkChips";
import { Pager } from "@/components/Pager/Pager";
import { ResultsGrid } from "@/components/ResultsGrid/ResultsGrid";
import { SearchBar } from "@/components/SearchBar/SearchBar";
import { copy } from "@/copy";
import { parseToman } from "@/lib/money";
import { searchHref, type SearchParams } from "@/lib/searchHref";

type Raw = Record<string, string | string[] | undefined>;
const KEYS = ["q", "occasion", "category", "min", "max", "page"] as const;

// Untrusted URL input → clean params: first value only, blanks dropped (F-05).
const clean = (raw: Raw): SearchParams =>
  Object.fromEntries(KEYS.map((k) => [k, [raw[k]].flat()[0]?.trim() || undefined]).filter(([, v]) => v));

export async function SearchResults({ searchParams }: { searchParams: Promise<Raw> }) {
  const params = clean(await searchParams);
  const [occasions, categories, result] = await Promise.all([
    listOccasions(),
    listCategories(),
    searchWorks({
      q: params.q, occasion: params.occasion, category: params.category,
      minPrice: parseToman(params.min ?? "") ?? undefined, maxPrice: parseToman(params.max ?? "") ?? undefined,
      page: Number(params.page) || 1,
    }),
  ]);
  const suggestions = occasions.map((o) => ({ name: o.name, href: searchHref({}, { occasion: o.slug }) }));
  return (
    <>
      <SearchBar id="search-q" action="/search" defaultValue={params.q} />
      <FilterBar params={params} occasions={occasions} categories={categories} />
      {result.works.length ? (
        <>
          <p aria-live="polite">{copy.search.results(result.total)}</p>
          <ResultsGrid works={result.works} />
          <Pager params={params} page={result.page} pages={result.pages} />
        </>
      ) : (
        <EmptyState
          text={params.q ? copy.home.empty(params.q) : copy.search.noMatch}
          actions={<LinkChips id="f-suggest" label={copy.home.hero.occasionsLabel} chips={suggestions} />}
        />
      )}
    </>
  );
}
