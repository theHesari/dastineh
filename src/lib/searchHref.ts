// Builds /search URLs (F-05): toggling a filter keeps the others and resets paging.
export type SearchParams = Partial<Record<"q" | "occasion" | "category" | "min" | "max" | "page", string>>;

const ORDER = ["q", "occasion", "category", "min", "max", "page"] as const;

export function searchHref(current: SearchParams, change: SearchParams, toggle = true) {
  const next: SearchParams = { ...current, page: undefined };
  for (const [key, value] of Object.entries(change) as [keyof SearchParams, string][]) {
    next[key] = toggle && current[key] === value ? undefined : value;
  }
  const qs = new URLSearchParams();
  for (const key of ORDER) if (next[key]) qs.set(key, next[key]!);
  const s = qs.toString();
  return s ? `/search?${s}` : "/search";
}
