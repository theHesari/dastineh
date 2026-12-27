"use server";
import { searchWorks } from "@/api/works";
import { parseToman } from "@/lib/money";
import type { SearchParams } from "@/lib/searchHref";
import { cleanSearchParams } from "@/lib/searchParams";

// F-05.R15: results for the search page's in-place updates. Params are untrusted: cleaned like the URL.
export async function loadSearch(raw: unknown) {
  const params: SearchParams = cleanSearchParams(raw && typeof raw === "object" ? (raw as Record<string, string>) : {});
  return searchWorks({
    q: params.q, occasion: params.occasion, category: params.category,
    minPrice: parseToman(params.min ?? "") ?? undefined, maxPrice: parseToman(params.max ?? "") ?? undefined,
    page: Number(params.page) || 1,
  });
}
