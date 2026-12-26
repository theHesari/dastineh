import { listCategories, listOccasions } from "@/api/taxonomy";
import { cleanSearchParams } from "@/lib/searchParams";
import { loadSearch } from "./actions";
import { SearchView } from "./SearchView";

type Raw = Record<string, string | string[] | undefined>;

// First render on the server (fast, readable by search engines); later changes happen in place (SearchView).
export async function SearchResults({ searchParams }: { searchParams: Promise<Raw> }) {
  const params = cleanSearchParams(await searchParams);
  const [occasions, categories, initial] = await Promise.all([listOccasions(), listCategories(), loadSearch(params)]);
  return <SearchView initial={initial} initialParams={params} occasions={occasions} categories={categories} />;
}
