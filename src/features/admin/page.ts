type Search = Promise<Record<string, string | string[] | undefined>>;

// The ?page= of an admin list: a positive whole number, else 1.
export async function pageOf(searchParams: Search): Promise<number> {
  const n = Number([(await searchParams).page].flat()[0]);
  return Number.isSafeInteger(n) && n > 0 ? n : 1;
}
