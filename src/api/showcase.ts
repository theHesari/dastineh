import "server-only";
import { sql } from "@/db/client";
import { firstSentence } from "@/lib/firstSentence";
import type { Artist, Term } from "@/types/listing";
import { toListing, type WorkRow } from "./rows";

// What the landings show besides the fresh works (F-02, F-03). Read-only; hidden works never appear.

// Landing heroes and the artist line (F-02.R1a, R12; F-03): verified artists with a workshop photo and a story, the one
// with the most recently featured work first, then the most works.
export async function listMakers(limit: number): Promise<{ artist: Artist; line: string }[]> {
  const rows = await sql<(WorkRow & { bio: string })[]>`select a.id artist_id, a.name artist_name, a.craft, a.city, a.verified,
      a.signature_url, a.photo_url, a.bio, '' id, '' title, 0 price, null image_url, null placeholder_icon
    from artists a join works w on w.artist_id = a.id and w.hidden_at is null
    where a.verified and a.photo_url is not null and coalesce(btrim(a.bio), '') <> ''
    group by a.id order by max(w.featured_at) desc nulls last, count(*) desc, a.id limit ${limit}`;
  return rows.map((r) => ({ artist: toListing(r).artist, line: firstSentence(r.bio) }));
}

export type CategoryCover = Term & { count: number; image?: { src: string; alt: string } };

// Shop by type: every category with its number of works and a stable cover photo (hashed order, not the newest work).
export async function listCategoryCovers(): Promise<CategoryCover[]> {
  const rows = await sql<{ slug: string; name: string; count: number; image_url: string | null; image_alt: string | null }[]>`
    select c.slug, c.name, count(w.id)::int count,
      (array_agg(w.image_url order by md5(w.id)) filter (where w.image_url is not null))[1] image_url,
      (array_agg(coalesce(w.image_alt, w.title) order by md5(w.id)) filter (where w.image_url is not null))[1] image_alt
    from categories c left join works w on w.category_slug = c.slug and w.hidden_at is null
    group by c.slug, c.name, c.position order by c.position`;
  return rows.map((r) => ({ slug: r.slug, name: r.name, count: r.count, image: r.image_url ? { src: r.image_url, alt: r.image_alt ?? r.name } : undefined }));
}
