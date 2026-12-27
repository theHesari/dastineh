import "server-only";
import { sql } from "@/db/client";

// F-06.R7, F-07.R13, F-19.R10: whether a public page's subject exists, checked in the proxy before the page streams, so
// a missing (or hidden) work, artist or inactive occasion gets a real 404 status, not a 200 with the not-found content.
export async function pageExists(kind: "works" | "artists" | "occasions", id: string): Promise<boolean> {
  const [row] =
    kind === "works" ? await sql`select 1 from works where id = ${id} and hidden_at is null`
    : kind === "artists" ? await sql`select 1 from artists where id = ${id}`
    : await sql`select 1 from occasions where slug = ${id} and active`;
  return Boolean(row);
}
