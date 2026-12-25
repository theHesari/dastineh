import "server-only";
import { sql } from "@/db/client";
import type { Term } from "@/types/listing";

// Buyers see active occasions only; artists may tag any occasion ahead of its season.
export const listOccasions = async ({ includeInactive = false } = {}): Promise<Term[]> => [
  ...(await sql<Term[]>`select slug, name from occasions ${includeInactive ? sql`` : sql`where active`} order by position`),
];
export const listCategories = async (): Promise<Term[]> => [...(await sql<Term[]>`select slug, name from categories order by position`)];

// F-19: an occasion page exists only while the occasion is active.
export async function getOccasion(slug: string): Promise<Term | null> {
  const [o] = await sql<Term[]>`select slug, name from occasions where slug = ${slug} and active`;
  return o ?? null;
}
