import "server-only";
import { sql } from "@/db/client";
import type { Term } from "@/types/listing";

export const listOccasions = async (): Promise<Term[]> => [...(await sql<Term[]>`select slug, name from occasions where active order by position`)];
export const listCategories = async (): Promise<Term[]> => [...(await sql<Term[]>`select slug, name from categories order by position`)];

// F-19: an occasion page exists only while the occasion is active.
export async function getOccasion(slug: string): Promise<Term | null> {
  const [o] = await sql<Term[]>`select slug, name from occasions where slug = ${slug} and active`;
  return o ?? null;
}
