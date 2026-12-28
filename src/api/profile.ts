import "server-only";
import { sql } from "@/db/client";
import { normalizeFa } from "@/lib/normalize";

const searchText = (title: string, artistName: string) => normalizeFa(`${title} ${artistName}`);
export const searchCols = (title: string, artistName: string) => {
  const text = searchText(title, artistName);
  return { search_text: text, search_compact: text.replace(/ /g, "") };
};

// F-12.R23: one name per person. users.name is what sign-in and orders know; an artist's artists.name is what buyers
// read, and each work's search text carries it — all three change together, for the session's own user only.
export async function saveName(userId: string, name: string): Promise<boolean> {
  return sql.begin(async (tx) => {
    const done = await tx`update users set name = ${name} where id = ${userId} returning id`;
    if (!done.length) return false;
    const [artist] = await tx<{ id: string }[]>`update artists set name = ${name} where user_id = ${userId} returning id`;
    if (artist) {
      const works = await tx<{ id: string; title: string }[]>`select id, title from works where artist_id = ${artist.id}`;
      for (const w of works) await tx`update works set ${sql(searchCols(w.title, name))} where id = ${w.id}`;
    }
    return true;
  });
}

// F-12.R23: the workshop photo in the account head and on the artist page; null takes it away.
export async function setArtistPhoto(userId: string, url: string | null): Promise<boolean> {
  const rows = await sql`update artists set photo_url = ${url} where user_id = ${userId} returning id`;
  return rows.length === 1;
}
