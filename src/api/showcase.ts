import "server-only";
import { sql } from "@/db/client";
import type { ArtistDetail, Listing, Term } from "@/types/listing";
import { toListing, type WorkRow } from "./rows";

// F-02.R8–R12: what the buyer landing shows below the hero. Read-only; hidden works never appear.
const cols = sql`w.id, w.title, w.price, w.image_url, w.image_alt, w.placeholder_icon,
  a.id artist_id, a.name artist_name, a.craft, a.city, a.verified, a.signature_url, a.photo_url`;

// Hero arches: one photographed work per artist (their earliest, so the row differs from the fresh-works strip).
export async function listShowcase(limit: number): Promise<Listing[]> {
  const rows = await sql<WorkRow[]>`select * from (
      select distinct on (a.id) ${cols}, w.featured_at, w.published_at from works w join artists a on a.id = w.artist_id
      where w.hidden_at is null and w.image_url is not null
      order by a.id, w.published_at
    ) t order by featured_at desc nulls last, md5(id) limit ${limit}`;
  return rows.map(toListing);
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

// Meet a maker: a verified artist with a story and a photo; the one with the most recently featured work, then most works.
export async function getFeaturedMaker(works = 3): Promise<ArtistDetail | null> {
  const [pick] = await sql<{ id: string }[]>`select a.id from artists a join works w on w.artist_id = a.id and w.hidden_at is null
    where a.verified and a.photo_url is not null and coalesce(btrim(a.bio), '') <> ''
    group by a.id order by max(w.featured_at) desc nulls last, count(*) desc, a.id limit 1`;
  if (!pick) return null;
  const rows = await sql<(WorkRow & { bio: string })[]>`select ${cols}, a.bio from works w join artists a on a.id = w.artist_id
    where a.id = ${pick.id} and w.hidden_at is null order by w.featured_at desc nulls last, w.published_at desc limit ${works}`;
  const { artist } = toListing(rows[0]);
  return { ...artist, bio: rows[0].bio, works: rows.map(toListing) };
}
