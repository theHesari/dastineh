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

type CoverRow = { slug: string; name: string; count: number; images: { src: string; alt: string }[] | null };

// A stable cover per tile (hashed order, not the newest work), never a photo another tile on the page already shows.
function pickCovers(rows: CoverRow[], used = new Set<string>()): CategoryCover[] {
  return rows.map((r) => {
    const image = r.images?.find((i) => !used.has(i.src)) ?? r.images?.[0];
    if (image) used.add(image.src);
    return { slug: r.slug, name: r.name, count: r.count, image };
  });
}

const images = sql`json_agg(json_build_object('src', w.image_url, 'alt', coalesce(w.image_alt, w.title)) order by md5(w.id))
  filter (where w.image_url is not null) images`;

// Shop by type: every category with its number of works and a cover photo.
export async function listCategoryCovers(): Promise<CategoryCover[]> {
  const rows = await sql<CoverRow[]>`select c.slug, c.name, count(w.id)::int count, ${images}
    from categories c left join works w on w.category_slug = c.slug and w.hidden_at is null
    group by c.slug, c.name, c.position order by c.position`;
  return pickCovers([...rows]);
}

// Shop by occasion (kit: the same 4:5 tile as a type): each active occasion with its number of works and a cover that
// differs from the type tiles' covers further down the page.
export async function listOccasionCovers(): Promise<CategoryCover[]> {
  const [rows, types] = await Promise.all([
    sql<CoverRow[]>`select o.slug, o.name, count(w.id)::int count, ${images}
      from occasions o left join work_occasions wo on wo.occasion_slug = o.slug
        left join works w on w.id = wo.work_id and w.hidden_at is null
      where o.active group by o.slug, o.name, o.position order by o.position`,
    listCategoryCovers(),
  ]);
  return pickCovers([...rows], new Set(types.filter((t) => t.count > 0).flatMap((t) => (t.image ? [t.image.src] : []))));
}
