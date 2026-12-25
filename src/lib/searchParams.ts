import type { SearchParams } from "./searchHref";

type Raw = Record<string, string | string[] | undefined>;
const KEYS = ["q", "occasion", "category", "min", "max", "page"] as const;
const MAX_LEN = 100;

// Untrusted URL input → clean params (F-04, F-05): first value, no NUL, length-capped, blanks dropped,
// page only as a safe positive integer.
export function cleanSearchParams(raw: Raw): SearchParams {
  const out: SearchParams = {};
  for (const key of KEYS) {
    const value = [raw[key]].flat()[0]?.replace(/\0/g, "").trim().slice(0, MAX_LEN);
    if (value) out[key] = value;
  }
  if (out.page && !(Number.isSafeInteger(Number(out.page)) && Number(out.page) > 0)) delete out.page;
  return out;
}
